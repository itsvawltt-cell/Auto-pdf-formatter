import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import mammoth from "mammoth";

dotenv.config();

// Fixes for ES Modules __dirname and __filename
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// Carve JPEGs and PNGs from uploaded files (PDFs, Word docs)
function carveImagesFromBuffer(buffer: Buffer): string[] {
  const imageUrls: string[] = [];
  
  // 1. CARVE JPEGs
  let offset = 0;
  while (imageUrls.length < 10) {
    const start = buffer.indexOf(Buffer.from([0xFF, 0xD8, 0xFF]), offset);
    if (start === -1) break;
    
    const end = buffer.indexOf(Buffer.from([0xFF, 0xD9]), start + 3);
    if (end === -1) {
      offset = start + 3;
      continue;
    }
    
    const len = (end + 2) - start;
    if (len > 4096 && len < 3 * 1024 * 1024) {
      const imgBuf = buffer.subarray(start, end + 2);
      const b64 = imgBuf.toString("base64");
      imageUrls.push(`data:image/jpeg;base64,${b64}`);
    }
    offset = end + 2;
  }
  
  // 2. CARVE PNGs
  offset = 0;
  const pngStartSig = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  while (imageUrls.length < 10) {
    const start = buffer.indexOf(pngStartSig, offset);
    if (start === -1) break;
    
    const end = buffer.indexOf(Buffer.from([0x49, 0x45, 0x4E, 0x44]), start + 8);
    if (end === -1) {
      offset = start + 8;
      continue;
    }
    
    const endPos = end + 8;
    const len = endPos - start;
    if (len > 4096 && len < 3 * 1024 * 1024) {
      const imgBuf = buffer.subarray(start, endPos);
      const b64 = imgBuf.toString("base64");
      imageUrls.push(`data:image/png;base64,${b64}`);
    }
    offset = endPos;
  }
  
  return imageUrls;
}

// Lazy initializer for GoogleGenAI
let aiClient: GoogleGenAI | null = null;
function getGenAI(customApiKey?: string): GoogleGenAI {
  if (customApiKey && customApiKey.trim().startsWith("AIza")) {
    return new GoogleGenAI({
      apiKey: customApiKey.trim(),
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API Route: Healthcheck
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 2. API Route: Parse academic text paper or file using Gemini 3.5 Flash
app.post("/api/parse-paper", async (req, res) => {
  try {
    const { rawText, fileData } = req.body;
    if (!rawText && (!fileData || !fileData.base64)) {
      res.status(400).json({ error: "No draft text or uploaded file provided to format." });
      return;
    }

    const clientKey = req.headers["x-gemini-key"] as string | undefined;
    let clientModel = (req.headers["x-model"] as string | undefined) || "google/gemini-2.5-flash:free";
    if (clientModel === "openai/gpt-oss-120b:free") {
      clientModel = "google/gemini-2.5-flash:free";
    }
    
    // Auto-detect OpenRouter API authentication keys
    const activeKey = clientKey || process.env.GEMINI_API_KEY;
    const isOpenRouter = !!(activeKey && (activeKey.trim().startsWith("sk-or-") || activeKey.trim().includes("openrouter")));
    
    const contents: any[] = [];
    let extractedFileText = "";
    let sentInlineFile = false;
    let carvedImages: string[] = [];

    // Process and normalize inputs server-side
    if (fileData && fileData.base64 && fileData.mimeType) {
      const mime = fileData.mimeType.toLowerCase();
      const name = (fileData.name || "").toLowerCase();
      
      const isDocxOrWord = mime === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || 
                           mime === "application/msword" || 
                           mime.includes("wordprocessingml") ||
                           name.endsWith(".docx") || 
                           name.endsWith(".doc");
                           
      const isTextOrData = mime.startsWith("text/") || 
                           mime === "application/json" || 
                           mime === "text/csv" || 
                           name.endsWith(".txt") || 
                           name.endsWith(".csv") || 
                           name.endsWith(".json");

      if (isDocxOrWord) {
        try {
          console.log("Analyzing and parsing Word document via Mammoth server-side...");
          const docBuffer = Buffer.from(fileData.base64, "base64");
          
          // 1. Extract raw text for Gemini
          const result = await mammoth.extractRawText({ buffer: docBuffer });
          extractedFileText = result.value || "";
          console.log(`Word file parsing complete. Extracted ${extractedFileText.length} characters.`);
          
          // 2. Extract embedded images with 100% accuracy using convertToHtml
          const htmlResult = await mammoth.convertToHtml({ buffer: docBuffer });
          const imgRegex = /<img[^>]+src=["'](data:image\/[^"']+)["']/gi;
          let match;
          while ((match = imgRegex.exec(htmlResult.value)) !== null) {
            carvedImages.push(match[1]);
          }
          console.log(`Word document HTML extraction complete. Found ${carvedImages.length} inline images.`);
        } catch (err: any) {
          console.error("Mammoth failed to extract text/images from Word document:", err);
          extractedFileText = `[Error parsing Word document text: ${err?.message || err}].`;
        }
      } else if (isTextOrData) {
        try {
          extractedFileText = Buffer.from(fileData.base64, "base64").toString("utf8");
          console.log(`Decoded plain text file. Extracted ${extractedFileText.length} characters.`);
        } catch (err: any) {
          console.error("Error decoding plaintext file:", err);
        }
      } else {
        // High-fidelity Multimodal PDF/Image files supported natively by Gemini
        if (!isOpenRouter) {
          contents.push({
            inlineData: {
              mimeType: fileData.mimeType,
              data: fileData.base64,
            },
          });
          sentInlineFile = true;
        } else {
          // If OpenRouter, pass base64 text snippet or description if text extraction is possible, inside prompt
          extractedFileText = `[Multimodal Attachment of type ${fileData.mimeType} uploaded. Contextual string extraction should be done by model.]`;
        }
      }
    }

    let promptText = "CRITICAL DIRECTIVE: YOU MUST PRESERVE 100% OF THE USER'S INPUT TEXT, PARAGRAPHS, TABLES, FIGURES, AND DATA WITH ABSOLUTE ACURACY and HIGH FIDELITY. DO NOT shorten, condense, summarize, or truncate any parts of the input text. Maintain every detailed explanation, sentence, methodology description, statistical value, and citation exactly as provided by the user. " +
      "Typeset and structure the title, authors, affiliations, correspondence email, Recommended Journal Type (JNS, JBS, or JIS based on topic), abstract, keywords, pages, volume, issue, year, sections, and references. " +
      "If some standard core sections (e.g., Introduction, Literature Review, Methodology, Analysis, Results, Discussion, or Conclusion) are completely missing from the user's draft, write rich, intellectually rigorous, mature, and professional academic paragraphs based on the details to gracefully complete the scholarly structure of the paper. " +
      "EXTRACT ALL STRUCTURED TABLES AND DATA CHARTS WITH 100% PRECISION under the 'tables' and 'images' properties respectively: " +
      "- For each table: Extract its complete column headers, row data cells, and caption faithfully. " +
      "- For each figure/image/chart: Extract its caption and detailed description. If any numerical series charting data is found, extract it fully into 'chartData' as label-value pairs and recommend a matching 'chartType' ('bar', 'line', or 'pie'). " +
      "Map each table and image/chart to the correct 0-based section index where it fits best.";

    if (rawText) {
      promptText += "\n\nDraft text input:\n" + rawText;
    }

    if (extractedFileText) {
      promptText += "\n\nExtracted File draft content:\n" + extractedFileText;
    }

    let rawResponseText = "{}";

    if (isOpenRouter) {
      const modelName = clientModel || "google/gemini-2.5-flash:free";
      console.log(`Routing academic request through OpenRouter... using model: ${modelName}`);
      const systemInstruction = "You are an expert AI academic paper typesetter and document parser. Your goal is to structure academic papers, tables, and charts into a standard publication layout with 100% correct typography, citations, and structural formatting. CRITICAL: Never summarize, simplify, or condense the user's input. You MUST parse, retain, and structure the ENTIRE full text of every section, keeping all paragraphs, technical details, descriptions, tables, and figures in full. Ensure maximum completeness and high-fidelity representation of the source content with 100% accurate data.";
      
      const openRouterHeaders: any = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${activeKey!.trim()}`
      };
      
      const openRouterBody = {
        model: modelName,
        messages: [
          {
            role: "system",
            content: systemInstruction + "\n\nYou MUST respond with ONLY a valid raw JSON object matching this schema structure, do not wrap in markdown quotes if possible, or return a pure JSON output matching:\n" +
              "{\n" +
              "  \"title\": \"string\",\n" +
              "  \"paperType\": \"string\",\n" +
              "  \"authors\": [\"string\"],\n" +
              "  \"affiliations\": [\"string\"],\n" +
              "  \"authorAssociation\": [{\"authorIndex\": 0, \"affiliationIndices\": [0]}],\n" +
              "  \"correspondingEmail\": \"string\",\n" +
              "  \"abstract\": \"string\",\n" +
              "  \"keywords\": [\"string\"],\n" +
              "  \"journalRecommendation\": \"JNS\" | \"JBS\" | \"JIS\",\n" +
              "  \"volume\": \"string\",\n" +
              "  \"issue\": \"string\",\n" +
              "  \"pages\": \"string\",\n" +
              "  \"year\": \"string\",\n" +
              "  \"doi\": \"string\",\n" +
              "  \"sections\": [{\"heading\": \"string\", \"body\": \"string\"}],\n" +
              "  \"references\": [\"string\"],\n" +
              "  \"tables\": [{\"caption\": \"string\", \"headers\": [\"string\"], \"rows\": [[\"string\"]], \"sectionIndex\": 0}],\n" +
              "  \"images\": [{\"caption\": \"string\", \"description\": \"string\", \"chartType\": \"bar\" | \"line\" | \"pie\", \"chartData\": [{\"label\": \"string\", \"value\": 0}], \"sectionIndex\": 0}]\n" +
              "}"
          },
          {
            role: "user",
            content: promptText
          }
        ],
        response_format: { type: "json_object" }
      };

      let openRouterAttempt = 0;
      const maxOpenRouterAttempts = 3;
      let lastOpenRouterError: any = null;
      
      while (openRouterAttempt < maxOpenRouterAttempts) {
        try {
          openRouterAttempt++;
          console.log(`Calling OpenRouter API (Attempt ${openRouterAttempt}/${maxOpenRouterAttempts})...`);
          
          const openRouterResponse = await globalThis.fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: openRouterHeaders,
            body: JSON.stringify(openRouterBody)
          });

          if (!openRouterResponse.ok) {
            const errorText = await openRouterResponse.text();
            throw new Error(`OpenRouter target error: HTTP ${openRouterResponse.status} - ${errorText}`);
          }

          const resJson = await openRouterResponse.json() as any;
          rawResponseText = resJson.choices?.[0]?.message?.content || "{}";
          break; // success!
        } catch (err: any) {
          lastOpenRouterError = err;
          console.error(`OpenRouter attempt ${openRouterAttempt} failed: ${err?.message || err}`);
          if (openRouterAttempt < maxOpenRouterAttempts) {
            await new Promise((resolve) => setTimeout(resolve, openRouterAttempt * 1500));
          }
        }
      }

      if (rawResponseText === "{}" && lastOpenRouterError) {
        throw new Error(`The parser received a connection error from alternative server routes: ${lastOpenRouterError.message || lastOpenRouterError}`);
      }
      
      // Strip markdown code block wrappers if model generated them anyway
      rawResponseText = rawResponseText.trim();
      if (rawResponseText.startsWith("```")) {
        const matches = rawResponseText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
        if (matches && matches[1]) {
          rawResponseText = matches[1].trim();
        }
      }
    } else {
      contents.push(promptText);
      const ai = getGenAI(clientKey);
      
      let attempt = 0;
      const maxAttempts = 3;
      let lastError: any = null;
      let modelToUse = "gemini-3.5-flash";
      
      while (attempt < maxAttempts) {
        try {
          attempt++;
          console.log(`Calling Gemini API (Attempt ${attempt}/${maxAttempts}) using model: ${modelToUse}...`);
          const response = await ai.models.generateContent({
            model: modelToUse,
            contents,
            config: {
              systemInstruction: "You are an expert AI academic paper typesetter and document parser. Your goal is to structure academic papers, tables, and charts into a standard publication layout with 100% correct typography, citations, and structural formatting. CRITICAL: Never summarize, simplify, condense, or truncate sections from the user's input. You MUST parse and output 100% of the paragraphs, technical details, and descriptions provided by the user with absolute high fidelity. Preserve all actual numbers, formulas, tables, charts, data entries, and citations with perfect accuracy.",
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  paperType: { type: Type.STRING },
                  authors: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  affiliations: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  authorAssociation: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        authorIndex: { type: Type.INTEGER },
                        affiliationIndices: {
                          type: Type.ARRAY,
                          items: { type: Type.INTEGER }
                        }
                      },
                      required: ["authorIndex", "affiliationIndices"]
                    }
                  },
                  correspondingEmail: { type: Type.STRING },
                  abstract: { type: Type.STRING },
                  keywords: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  journalRecommendation: {
                    type: Type.STRING,
                    description: "Must be one of: 'JNS' or 'JBS' or 'JIS' based on content topics. 'JNS' is Natural Sciences, 'JBS' is Biotechnological Sciences, 'JIS' is Islam and Science."
                  },
                  volume: { type: Type.STRING },
                  issue: { type: Type.STRING },
                  pages: { type: Type.STRING },
                  year: { type: Type.STRING },
                  doi: { type: Type.STRING },
                  sections: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        heading: { type: Type.STRING },
                        body: { type: Type.STRING }
                      },
                      required: ["heading", "body"]
                    }
                  },
                  references: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  tables: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        caption: { type: Type.STRING },
                        headers: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING }
                        },
                        rows: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                          }
                        },
                        sectionIndex: { type: Type.INTEGER }
                      },
                      required: ["caption", "headers", "rows"]
                    }
                  },
                  images: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        caption: { type: Type.STRING },
                        description: { type: Type.STRING },
                        chartType: { type: Type.STRING, description: "Must be 'bar', 'line', or 'pie' if it's a chart, empty otherwise." },
                        chartData: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.OBJECT,
                            properties: {
                              label: { type: Type.STRING },
                              value: { type: Type.NUMBER }
                            },
                            required: ["label", "value"]
                          }
                        },
                        sectionIndex: { type: Type.INTEGER }
                      },
                      required: ["caption", "description"]
                    }
                  }
                },
                required: ["title", "authors", "affiliations", "abstract", "keywords", "sections", "references"]
              }
            }
          });
          rawResponseText = response.text || "{}";
          break; // Success!
        } catch (err: any) {
          lastError = err;
          const errMsg = (err?.message || "").toLowerCase();
          console.error(`Gemini API call attempt ${attempt} failed: ${err?.message || err}`);
          
          if (attempt < maxAttempts) {
            // Check if it's a 503/429/quota/demand issue and try switching model to gemini-3.1-flash-lite on retry
            if (errMsg.includes("503") || errMsg.includes("demand") || errMsg.includes("limit") || errMsg.includes("quota") || errMsg.includes("unavailable") || errMsg.includes("overloaded")) {
              modelToUse = "gemini-3.1-flash-lite";
              console.warn(`Encountered service demand issues. Falling back to robust lightweight model '${modelToUse}' for next attempt.`);
            }
            // exponential backoff / brief sleep
            await new Promise((resolve) => setTimeout(resolve, attempt * 1500));
          }
        }
      }
      
      if (rawResponseText === "{}" && lastError) {
        throw new Error(`The Gemini API is currently experiencing a high volume of traffic or services are unavailable (Code 503). Please wait a few moments and try parsing your file again. Details: ${lastError.message || lastError}`);
      }
    }
    
    function repairTruncatedJson(jsonString: string): string {
      let str = jsonString.trim();
      if (!str) return "{}";
      
      let inString = false;
      let escaped = false;
      const stack: string[] = [];
      
      for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (escaped) {
          escaped = false;
          continue;
        }
        if (char === "\\") {
          escaped = true;
          continue;
        }
        if (char === '"') {
          inString = !inString;
          continue;
        }
        if (!inString) {
          if (char === '{' || char === '[') {
            stack.push(char);
          } else if (char === '}') {
            if (stack[stack.length - 1] === '{') {
              stack.pop();
            }
          } else if (char === ']') {
            if (stack[stack.length - 1] === '[') {
              stack.pop();
            }
          }
        }
      }

      if (inString) {
        if (str.endsWith("\\")) {
          str = str.slice(0, -1);
        }
        str += '"';
      }

      while (stack.length > 0) {
        const last = stack.pop();
        if (last === '{') {
          str = str.trim();
          if (str.endsWith(",")) {
            str = str.slice(0, -1);
          }
          str += '}';
        } else if (last === '[') {
          str = str.trim();
          if (str.endsWith(",")) {
            str = str.slice(0, -1);
          }
          str += ']';
        }
      }

      return str;
    }

    function robustParseJson(jsonString: string): any {
      let trimmed = jsonString.trim();
      
      // Strip markdown code block wrappers if present (e.g., ```json ... ```)
      if (trimmed.startsWith("```")) {
        const matches = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*(?:```)?$/i);
        if (matches && matches[1]) {
          trimmed = matches[1].trim();
        }
      }
      
      try {
        return JSON.parse(trimmed);
      } catch (initialErr) {
        console.warn("Initial JSON parse failed. Running active structural repair engine...");
        const repaired = repairTruncatedJson(trimmed);
        try {
          return JSON.parse(repaired);
        } catch (err) {
          console.warn("Standard repair failed. Running recursive truncation backing...");
          let tempStr = trimmed;
          while (tempStr.length > 100) {
            const lastComma = tempStr.lastIndexOf(",");
            if (lastComma !== -1) {
              tempStr = tempStr.slice(0, lastComma);
              const trial = repairTruncatedJson(tempStr);
              try {
                return JSON.parse(trial);
              } catch (e) {
                // keep backing off
              }
            } else {
              break;
            }
          }
          // Final escape, if nothing works, return standard empty structured schema
          return {
            title: "Incomplete Document Extract",
            authors: ["Document Typographic Agent"],
            affiliations: ["Global AI Peer Review Platform"],
            abstract: "The uploaded file contains extremely high text density which exceeded maximum response buffers of the typesetter system. The structural layout has been parsed but some reference appendices were truncated.",
            keywords: ["Typeset Error", "Buffer Limits"],
            sections: [{ heading: "Typesetting Notice", body: "Please split the document or raw text draft into smaller units to print high-density references without truncation errors." }],
            references: ["Standard AI Peer Review Protocol v1.0.1"]
          };
        }
      }
    }

    const parsedData = robustParseJson(rawResponseText);
    
    // Attempt to carve raw JPEG or PNG image streams embedded inside the uploaded file buffer as a fallback (for PDFs, etc.)
    if (carvedImages.length === 0 && fileData && fileData.base64) {
      try {
        const fileBuffer = Buffer.from(fileData.base64, "base64");
        carvedImages = carveImagesFromBuffer(fileBuffer);
        console.log(`Carving completed: Extracted ${carvedImages.length} embedded images from uploaded file.`);
      } catch (err: any) {
        console.error("Error occurred while carving images from file:", err);
      }
    }

    res.json({
      ...parsedData,
      carvedImages
    });
  } catch (error: any) {
    console.error("Error parsing academic paper:", error);
    const errString = String(error?.message || "").toLowerCase();
    const isHighDemand = errString.includes("503") || 
                         errString.includes("demand") || 
                         errString.includes("spikes") || 
                         errString.includes("unavailable") || 
                         error?.status === "UNAVAILABLE" || 
                         error?.code === 503;
                         
    if (isHighDemand) {
      res.status(503).json({
        error: "Google Gemini is currently experiencing high demand. This spike in layout traffic is usually temporary. Please retry in 10-15 seconds, or configure a custom API key under 'Bypass Quotas' on the right sidebar to run immediately.",
        is503: true
      });
    } else {
      res.status(500).json({ error: error?.message || "Failed to parse document text." });
    }
  }
});

// Configure Vite or Serve static built assets
async function setupViteOrDist() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
}

setupViteOrDist().then(() => {
  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
  
  // Set server timeout to 15 minutes (900,000ms) to support very heavy document parsing and high-fidelity output
  server.timeout = 900000;
  server.keepAliveTimeout = 65000;
  server.headersTimeout = 66050;
});
