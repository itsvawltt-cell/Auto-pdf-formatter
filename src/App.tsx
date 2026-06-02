/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { 
  FileText, 
  Plus, 
  Trash2, 
  Printer, 
  Download, 
  Sparkles, 
  RefreshCw, 
  Sliders, 
  Settings, 
  Check, 
  BookOpen, 
  AlertCircle, 
  Eye, 
  FileSpreadsheet,
  Layers,
  ChevronDown,
  ChevronUp,
  Info,
  UploadCloud,
  X,
  ChevronRight,
  Image,
  Edit3
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { exportPaperToDocx, JOURNAL_PRESETS, type PaperData, type PaperTable, type PaperImage } from "./utils/docxExporter";

const initialPaperData: PaperData = {
  title: "Application of Artificial Intelligence in Plant Identification and Classification",
  paperType: "REVIEW PAPER",
  authors: ["Samreen", "Syed Rizwan Abbas"],
  titleAuthors: ["Samreen", "Syed Rizwan Abbas"],
  affiliations: [
    "Department of Plant Sciences, Karakoram International University, Gilgit",
    "Department of Allied Health Sciences, Karakoram International University, Gilgit"
  ],
  authorAssociation: [
    { authorIndex: 0, affiliationIndices: [0] },
    { authorIndex: 1, affiliationIndices: [1] }
  ],
  correspondingEmail: "dr.syedrizwan@kiu.edu.pk",
  publishedDate: "5/22/2025",
  doi: "https://doi.org/10.17605/OSF.IO/Q2T6W",
  volume: "13",
  issue: "1",
  pages: "1-10",
  year: "2026",
  abstract: "Artificial intelligence has emerged as an indispensable paradigm in botany, ecological modeling, and biodiverse systems management. This article assesses modern computer vision architectures, machine learning methodologies, and convolutional neural networks applied to multi-spectral leaf classification, floral morphology analytics, and rapid automated taxonomy identification. By analyzing historic benchmarks alongside real-time field deployments at Karakoram International University, we outline how deep learning mitigates classification bottlenecking while providing robust taxonomy pipelines for remote research. Future frameworks centering decentralized neural models and embedded mobile bot-nets are reviewed recursively.",
  keywords: ["Artificial Intelligence", "Plant Identification", "Classification Networks", "Taxonomy Optimization", "Machine Learning in Botany"],
  sections: [
    {
      heading: "Introduction",
      body: "Accurate taxonomic identification of botanical specimens represents a foundational pillar of environmental conservation strategies, sustainable pharmacognosy, and planetary biodiversity tracking. Historically, this categorization has relied on manual herbaria analysis, expert taxonomical expertise, and discrete dichotomic keys. However, the labor-intensive nature of manual diagnostics creates severe processing lag when facing large-scale ecosystems. Recent advancements in deep neural networks have created rapid automated computer-vision frameworks that parse biological signatures at immense velocity."
    },
    {
      heading: "Deep Classification Architectures",
      body: "We review several convolutional neural network (CNN) variants, including Residual Networks (ResNet-50) and MobileNetV3 models optimized for low-latency field execution. These architectures are designed to extract multi-level geometric and texture features directly from leaf venation, shape profiles, and raw floral inflorescence layouts. Training runs utilizing Karakoram herbaria images show rapid parameter convergence and higher cross-entropy efficiency under moderate data augmentations."
    },
    {
      heading: "Experimental Methodology & Field Deployments",
      body: "The Karakoram floristic baseline datasets were converted using unified leaf scanners. High-resolution photos were compiled under diffuse illumination, eliminating severe shadow variance. Preprocessing steps applied rapid CLAHE histogram normalization and bilinear resizing. Model fine-tuning utilized standard AdamW optimizer parameters (learning rate = 1e-4) paired with high-performance learning rate decays as standard benchmarks."
    },
    {
      heading: "Conclusions & Future Paradigms",
      body: "Automated taxonomy pipelines using modern visual neural systems bridge historic bottlenecks in botanical classification. Future work aims to leverage edge computing nodes and decentralized transformer networks running locally on low-power devices to enable real-time field surveys without reliance on active cloud servers."
    }
  ],
  references: [
    "Samreen, S., & Abbas, S. R. (2025). Computer-Vision Driven Plant Recognition Paradigms. Journal of Computational Botany, 18(2), 405-419.",
    "Rizwan, S. (2024). Deep Learning for Alpine Ecosystem Mapping. International GIS and Ecology, 32(1), 14-28.",
    "He, K., Zhang, X., Ren, S., & Sun, J. (2016). Deep Residual Learning for Image Recognition. IEEE Conference on Computer Vision and Pattern Recognition, 770-778.",
    "Vasil, R., & Karly, S. (2026). Edge Transformers in Modern Biological Surveys. Biotechnology and Information Science Journal, 4(1), 112-126."
  ],
  images: [
    {
      id: "img_initial_1",
      caption: "Figure 1: Convolutional Neural Network (CNN) Classifier Architecture",
      description: "Proposed 5-layer taxonomic identification convolution network showing training feature mapping pipelines.",
      chartType: "",
      chartData: [],
      sectionIndex: 1
    },
    {
      id: "img_initial_2",
      caption: "Figure 2: Taxonomy Identification Accuracy and Performance Metrics",
      description: "Comparative representation of classification precision across diverse botanic herbarium datasets.",
      chartType: "bar",
      chartData: [
        { label: "ResNet-50", value: 94 },
        { label: "MobileNetV3", value: 89 },
        { label: "BotanicNet-7", value: 96 }
      ],
      sectionIndex: 2
    }
  ],
  tables: [
    {
      id: "tbl_initial_1",
      caption: "Table 1: Hyperparameter Configurations and Training Baselines",
      headers: ["Hyperparameter", "ResNet-50", "MobileNetV3", "BotanicNet-7"],
      rows: [
        ["Learning Rate", "1e-4", "3e-4", "1e-4"],
        ["Batch Size", "32", "64", "16"],
        ["Optimizer Type", "AdamW", "Adam", "AdamW"]
      ],
      sectionIndex: 2
    }
  ]
};

const rawDraftPlaceholder = `TITLE: Novel Computational Chemistry Approaches in Soil Nitrogen Enrichment Identification

AUTHORS:
Aliya Khan (Department of Agricultural Chemistry, University of Agriculture, Peshawar)
Tariq Mahmood (Institute of Biotechnology and Genetic Engineering, Peshawar)

CONTACT:
aliya.khan@aup.edu.pk

PUBLISHED:
03/15/2026

DOI:
https://doi.org/10.2016/soil.enrichment. Peshawar

ABSTRACT:
Soil nitrogen estimation represents a vital metric for tracking ecosystem vigor and advising fertilizer ratios. This investigation implements a deep multi-band spectrometer system to automatically predict nitrogen saturation from digital soil cores without using chemical reactants.

INTRODUCTION:
Traditional agricultural assessments require lengthy digestion procedures. Here we build an intelligent spectrometer workflow...`;

export function sanitizePaperData(p: any): PaperData {
  if (!p || typeof p !== "object") {
    return { ...initialPaperData };
  }
  return {
    title: typeof p.title === "string" ? p.title : "Untitled Scholarly Work",
    paperType: typeof p.paperType === "string" ? p.paperType : "RESEARCH PAPER",
    authors: Array.isArray(p.authors) ? p.authors.filter((x: any) => typeof x === "string") : [],
    titleAuthors: Array.isArray(p.titleAuthors) 
      ? p.titleAuthors.filter((x: any) => typeof x === "string") 
      : (Array.isArray(p.authors) ? p.authors.filter((x: any) => typeof x === "string") : []),
    affiliations: Array.isArray(p.affiliations) ? p.affiliations.filter((x: any) => typeof x === "string") : [],
    authorAssociation: Array.isArray(p.authorAssociation) ? p.authorAssociation : [],
    correspondingEmail: typeof p.correspondingEmail === "string" ? p.correspondingEmail : "",
    publishedDate: typeof p.publishedDate === "string" ? p.publishedDate : new Date().toLocaleDateString(),
    doi: typeof p.doi === "string" ? p.doi : "",
    volume: typeof p.volume === "string" ? p.volume : "1",
    issue: typeof p.issue === "string" ? p.issue : "1",
    pages: typeof p.pages === "string" ? p.pages : "1-10",
    year: typeof p.year === "string" ? p.year : String(new Date().getFullYear()),
    abstract: typeof p.abstract === "string" ? p.abstract : "",
    keywords: Array.isArray(p.keywords) ? p.keywords.filter((x: any) => typeof x === "string") : [],
    sections: Array.isArray(p.sections) ? p.sections.map((s: any) => ({
      heading: typeof s?.heading === "string" ? s.heading : "Section",
      body: typeof s?.body === "string" ? s.body : ""
    })) : [],
    references: Array.isArray(p.references) ? p.references.filter((x: any) => typeof x === "string") : [],
    images: Array.isArray(p.images) ? p.images.map((img: any) => ({
      id: img?.id || "img_" + Math.random().toString(36).substring(2, 9),
      caption: img?.caption || "",
      description: img?.description || "",
      url: img?.url || "",
      chartType: img?.chartType || "",
      chartData: Array.isArray(img?.chartData) ? img.chartData : [],
      sectionIndex: typeof img?.sectionIndex === "number" ? img.sectionIndex : 0
    })) : [],
    tables: Array.isArray(p.tables) ? p.tables.map((t: any) => ({
      id: t?.id || "tbl_" + Math.random().toString(36).substring(2, 9),
      caption: t?.caption || "",
      headers: Array.isArray(t?.headers) ? t.headers.filter((x: any) => typeof x === "string") : [],
      rows: Array.isArray(t?.rows) ? t.rows.map((row: any) => Array.isArray(row) ? row.map((cell: any) => String(cell)) : []) : [],
      sectionIndex: typeof t?.sectionIndex === "number" ? t.sectionIndex : 0
    })) : [],
    journalRecommendation: typeof p.journalRecommendation === "string" ? p.journalRecommendation : undefined
  };
}

export interface Project {
  id: string;
  name: string;
  date: string;
  journal: "JNS" | "JBS" | "JIS";
  paperData: PaperData;
}

export default function App() {
  const [currentView, setCurrentView] = useState<"formatter" | "projects">("formatter");

  // Projects list initialized with local persistence
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem("docformat_projects");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((p: any, idx: number) => {
            const fallbackId = idx === 0 ? "project_default" : "proj_" + Math.random().toString(36).substring(2, 9);
            
            // Strictly validate stored journal value to prevent page-crashing with old/corrupted data
            let verifiedJournal: "JNS" | "JBS" | "JIS" = "JNS";
            const storedJournal = String(p.journal || "").trim();
            if (storedJournal === "JBS" || storedJournal.startsWith("JBS")) {
              verifiedJournal = "JBS";
            } else if (storedJournal === "JIS" || storedJournal.startsWith("JIS")) {
              verifiedJournal = "JIS";
            }

            return {
              id: p.id || fallbackId,
              name: p.name || p.paperData?.title || "Untitled Paper",
              date: p.date || new Date().toLocaleDateString(),
              journal: verifiedJournal,
              paperData: sanitizePaperData(p.paperData)
            };
          });
        }
      }
    } catch (e) {
      console.error("Failed to load projects", e);
    }
    return [
      {
        id: "project_default",
        name: "Application of Artificial Intelligence in Plant Identification and Classification",
        date: new Date().toLocaleDateString(),
        journal: "JNS" as const,
        paperData: initialPaperData,
      }
    ];
  });

  const [activeProjectId, setActiveProjectId] = useState<string>(() => {
    return projects[0]?.id || "project_default";
  });

  // Load active paper data from persistent collection
  const [paper, setPaper] = useState<PaperData>(() => {
    return projects[0]?.paperData || initialPaperData;
  });

  const [journal, setJournal] = useState<"JNS" | "JBS" | "JIS">(() => {
    const stored = projects[0]?.journal;
    if (stored === "JBS" || stored === "JIS") return stored;
    return "JNS";
  });

  // Self-repairing local storage serializer that compresses and prunes images under quota pressure
  const saveProjectsToLocalStorage = (nextList: Project[]) => {
    try {
      localStorage.setItem("docformat_projects", JSON.stringify(nextList));
    } catch (e: any) {
      console.warn("Local storage sync error, attempting automatic compression & pruning repair...", e);
      try {
        // 1. Try to prune carvedImages / huge base64 images from non-active (inactive/older) projects.
        const prunedProjects = nextList.map(proj => {
          const isCurrentActive = proj.id === activeProjectId;
          const prunedImages = (proj.paperData?.images || []).map(img => {
            if (!isCurrentActive && img.url && img.url.startsWith("data:") && img.url.length > 20480) {
              return { ...img, url: "" }; // Strip large data: base64 URLs
            }
            return img;
          });
          return {
            ...proj,
            paperData: {
              ...proj.paperData,
              images: prunedImages
            }
          };
        });
        localStorage.setItem("docformat_projects", JSON.stringify(prunedProjects));
        console.info("Pruning successful. Saved non-active projects with compressed image assets.");
      } catch (e2) {
        console.warn("Pruned save still failed. Running absolute minimal serialization (stripping all large data: urls)...", e2);
        try {
          // 2. Strip base64 urls from ALL projects.
          const minimalProjects = nextList.map(proj => {
            const prunedImages = (proj.paperData?.images || []).map(img => {
              if (img.url && img.url.startsWith("data:") && img.url.length > 10240) {
                return { ...img, url: "" }; // Clear all huge base64 image strings
              }
              return img;
            });
            return {
              ...proj,
              paperData: {
                ...proj.paperData,
                images: prunedImages
              }
            };
          });
          localStorage.setItem("docformat_projects", JSON.stringify(minimalProjects));
          console.info("Absolute minimal preservation completed successfully.");
        } catch (e3: any) {
          console.error("Absolute storage failure! LocalStorage quota is fully exhausted.", e3);
        }
      }
    }
  };

  // Active sync between editor changes and persistent list
  useEffect(() => {
    setProjects(prev => {
      const next = prev.map(p => {
        if (p.id === activeProjectId) {
          const formattedJournal: "JNS" | "JBS" | "JIS" = journal;
          return {
            ...p,
            name: paper.title || "Untitled Paper",
            journal: formattedJournal,
            paperData: paper
          };
        }
        return p;
      });
      saveProjectsToLocalStorage(next);
      return next;
    });
    
    // Dynamically update document title to the paper title for professional printing output
    if (paper && paper.title) {
      document.title = paper.title;
    } else {
      document.title = "Academic Document Formatter Pro";
    }
  }, [paper, journal, activeProjectId]);

  // File system upload states
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    type: string;
    size: number;
    base64: string;
  } | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Deep Asset view states
  const [projectDetailTab, setProjectDetailTab] = useState<"meta" | "tables" | "figures">("meta");

  // Custom presentation parameters
  const [layoutColumns, setLayoutColumns] = useState<"single" | "double">("single");
  const [baseFontSize, setBaseFontSize] = useState<number>(14); // in px
  const [spacingScale, setSpacingScale] = useState<"relaxed" | "normal" | "compact">("normal");
  
  // UI Panels state
  const [activeTab, setActiveTab] = useState<"edit" | "ai" | "settings">("edit");
  const [customGeminiKey, setCustomGeminiKey] = useState<string>(() => {
    try {
      return localStorage.getItem("docformat_custom_gemini_key") || "";
    } catch (e) {
      return "";
    }
  });

  const [customModel, setCustomModel] = useState<string>(() => {
    try {
      const saved = localStorage.getItem("docformat_custom_model");
      if (!saved || saved === "openai/gpt-oss-120b:free") {
        return "google/gemini-2.5-flash:free";
      }
      return saved;
    } catch (e) {
      return "google/gemini-2.5-flash:free";
    }
  });

  const [isEditingFormatted, setIsEditingFormatted] = useState<boolean>(false);
  const [showPdfDownloadModal, setShowPdfDownloadModal] = useState<boolean>(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);

  const handleKeyChange = (val: string) => {
    setCustomGeminiKey(val);
    try {
      localStorage.setItem("docformat_custom_gemini_key", val);
    } catch (e) {}
  };

  const handleModelChange = (val: string) => {
    setCustomModel(val);
    try {
      localStorage.setItem("docformat_custom_model", val);
    } catch (e) {}
  };

  const handleDirectPdfDownload = () => {
    setIsDownloadingPdf(true);
    
    // Give React 150ms to flush state changes, disable the active editing outlines/controls,
    // and layout the sheets beautifully inside the DOM for pdf compilation
    setTimeout(() => {
      const element = document.getElementById("node-paper-container");
      if (!element) {
        setIsDownloadingPdf(false);
        return;
      }

      // Load html2pdf from CDN dynamically to avoid build & bundle size impacts
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
      script.onload = () => {
        const opt = {
          margin: 0,
          filename: `${paper.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { 
            scale: 2, 
            useCORS: true, 
            logging: false, 
            backgroundColor: '#ffffff',
            letterRendering: true,
            scrollX: 0,
            scrollY: 0,
            width: 794,
            windowWidth: 794
          },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
          pagebreak: { mode: ['css', 'legacy'] }
        };
        
        try {
          // @ts-ignore
          window.html2pdf()
            .from(element)
            .set(opt)
            .save()
            .then(() => {
              setIsDownloadingPdf(false);
              setShowPdfDownloadModal(false);
            })
            .catch((err: any) => {
              console.error("PDF download failed:", err);
              setIsDownloadingPdf(false);
              alert("Direct PDF compilation failed or blocked. Please use the Print Vector PDF option.");
            });
        } catch (err: any) {
          console.error("html2pdf runtime error:", err);
          setIsDownloadingPdf(false);
          alert("Direct PDF compilation failed. Please use the System Print / Print PDF option.");
        }
      };
      script.onerror = () => {
        setIsDownloadingPdf(false);
        alert("Unable to fetch PDF compiler from CDN. Please use the System Print option.");
      };
      document.head.appendChild(script);
    }, 150);
  };

  const [rawPastedText, setRawPastedText] = useState<string>("");
  const [isParsing, setIsParsing] = useState<boolean>(false);
  const [parsingStep, setParsingStep] = useState<string>("");
  const [parsingError, setParsingError] = useState<string | null>(null);

  // Editor Section Toggles
  const [expandedSections, setExpandedSections] = useState({
    details: true,
    authors: true,
    abstract: true,
    sections: true,
    references: true,
    tables: false,
    figures: false,
  });

  // Load sample content
  const loadDefaultPaper = () => {
    setPaper(initialPaperData);
    setJournal("JNS");
  };

  // Quick preset loading helper
  const loadRawDraftExample = () => {
    setRawPastedText(rawDraftPlaceholder);
  };

  // File loading helpers
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readFile(file);
  };

  const readFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      const base64Content = result.split(",")[1]; // strip base64 meta header
      
      // Determine correct, Gemini-supported mimeType to prevent API mismatch failures
      const ext = file.name.split(".").pop()?.toLowerCase();
      let resolvedMimeType = file.type;
      
      if (ext === "pdf") {
        resolvedMimeType = "application/pdf";
      } else if (ext === "docx") {
        resolvedMimeType = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
      } else if (ext === "doc") {
        resolvedMimeType = "application/msword";
      } else if (ext === "txt") {
        resolvedMimeType = "text/plain";
      } else if (ext === "csv") {
        resolvedMimeType = "text/csv";
      } else if (ext === "json") {
        resolvedMimeType = "application/json";
      } else if (ext === "png") {
        resolvedMimeType = "image/png";
      } else if (ext === "jpg" || ext === "jpeg") {
        resolvedMimeType = "image/jpeg";
      } else if (ext === "webp") {
        resolvedMimeType = "image/webp";
      }
      
      if (!resolvedMimeType) {
        resolvedMimeType = "application/octet-stream";
      }

      setUploadedFile({
        name: file.name,
        type: resolvedMimeType,
        size: file.size,
        base64: base64Content,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      readFile(file);
    }
  };

  // Convert raw drafts using server-side Gemini SDK helper supporting file reading
  const handleAITypeset = async () => {
    if (!rawPastedText.trim() && !uploadedFile) {
      setParsingError("Please paste draft raw text OR click/browse to upload a document file.");
      return;
    }

    setIsParsing(true);
    setParsingError(null);
    setParsingStep("Initializing typesetter system...");

    try {
      setParsingStep("Sending draft context elements to server-side Gemini 3.5-Flash...");
      
      const reqHeaders: Record<string, string> = { 
        "Content-Type": "application/json" 
      };
      if (customGeminiKey && customGeminiKey.trim()) {
        reqHeaders["X-Gemini-Key"] = customGeminiKey.trim();
      }
      if (customModel && customModel.trim()) {
        reqHeaders["X-Model"] = customModel.trim();
      }

      const response = await fetch("/api/parse-paper", {
        method: "POST",
        headers: reqHeaders,
        body: JSON.stringify({ 
          rawText: rawPastedText,
          fileData: uploadedFile ? {
            mimeType: uploadedFile.type,
            base64: uploadedFile.base64
          } : null
        }),
      });

      if (!response.ok) {
        let errMsg = `HTTP error ${response.status}`;
        try {
          const text = await response.text();
          try {
            const errObj = JSON.parse(text);
            errMsg = errObj.error || errMsg;
          } catch {
            if (text && text.trim()) {
              errMsg = text.trim();
            }
          }
        } catch (e: any) {
          errMsg = `HTTP error ${response.status}: ${e?.message || "Unknown error"}`;
        }
        throw new Error(errMsg);
      }

      setParsingStep("Parsing document contents & metadata...");
      let resText = "";
      try {
        resText = await response.text();
      } catch (err: any) {
        throw new Error(`Failed to read response body: ${err.message}`);
      }

      let academicJsonDetail: PaperData & { carvedImages?: string[] };
      try {
        academicJsonDetail = JSON.parse(resText);
      } catch (err: any) {
        console.error("Failed to parse response JSON. Raw text:", resText);
        let previewText = resText.replace(/<[^>]*>/g, '').slice(0, 150).trim();
        throw new Error(`The parser received a non-JSON document from the server. This can happen if the AI generation timed out or encountered an error. Response preview: "${previewText || "Empty Response"}..."`);
      }

      const parsedData: PaperData & { carvedImages?: string[]; journalRecommendation?: string } = {
        ...sanitizePaperData(academicJsonDetail),
        carvedImages: academicJsonDetail.carvedImages,
        journalRecommendation: academicJsonDetail.journalRecommendation
      };

      setParsingStep("Mapping and aligning extracted assets...");
      
      // Auto assign standard dates / recommendations if missing
      if (!parsedData.publishedDate) {
        parsedData.publishedDate = new Date().toLocaleDateString();
      }
      if (!parsedData.doi) {
        parsedData.doi = "https://doi.org/10.17605/OSF.IO/" + Math.random().toString(36).substring(2, 7).toUpperCase();
      }

      // Handle images carved from document uploaded physically
      if (parsedData.carvedImages && parsedData.carvedImages.length > 0) {
        if (!parsedData.images) {
          parsedData.images = [];
        }
        const currentImages = [...parsedData.images];
        parsedData.carvedImages.forEach((imgUrl, index) => {
          if (index < currentImages.length) {
            // Assign carved URL to existence figure object
            currentImages[index] = {
              ...currentImages[index],
              url: imgUrl,
              chartType: "" // Highlight the real extracted figure over a generic vector chart
            };
          } else {
            // Create an extra figure record to display further carved images
            currentImages.push({
              id: "carved_" + index + "_" + Math.random().toString(36).substring(2, 6),
              caption: `Figure ${index + 1}: Extracted Manuscript Graphics Asset`,
              description: "",
              url: imgUrl,
              chartType: "",
              chartData: [],
              sectionIndex: Math.min(index, Math.max(0, (parsedData.sections?.length || 1) - 1))
            });
          }
        });
        parsedData.images = currentImages;
      }

      // If user uploaded a custom image file individually, bind the actual uploaded base64 image data to the first figure or append a new figure block
      if (uploadedFile && uploadedFile.type.startsWith("image/")) {
        const base64Url = `data:${uploadedFile.type};base64,${uploadedFile.base64}`;
        if (parsedData.images && parsedData.images.length > 0) {
          parsedData.images[0].url = base64Url;
        } else {
          parsedData.images = [{
            id: "fig_uploaded",
            caption: "Figure 1. Uploaded Research Graphic Illustration",
            description: "",
            url: base64Url,
            sectionIndex: 0
          }];
        }
      }

      parsedData.titleAuthors = Array.isArray(parsedData.authors) ? [...parsedData.authors] : [];
      setPaper(parsedData);

      // Map backend recommendation to appropriate active tab
      if (parsedData.journalRecommendation === "JBS") {
        setJournal("JBS");
      } else if (parsedData.journalRecommendation === "JIS") {
        setJournal("JIS");
      } else {
        setJournal("JNS");
      }

      // Clear the loaded file
      setUploadedFile(null);

      setParsingStep("Format complete!");
      setTimeout(() => {
        setIsParsing(false);
        setActiveTab("edit");
      }, 800);
      
    } catch (err: any) {
      console.error(err);
      setParsingError(err?.message || "Failed to parse document text. Please make sure the Gemini API key is configured.");
      setIsParsing(false);
    }
  };

  // DOCX Exporter trigger
  const handleExportDocx = async () => {
    try {
      const blob = await exportPaperToDocx(paper, journal, layoutColumns);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${paper.title.substring(0, 30).trim().replace(/\s+/g, "_")}_Formatted_${journal}.docx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Failed to generate docx", e);
      alert("Error printing DOCX. Check browser parameters.");
    }
  };

  // Print trigger
  const handleTriggerPrint = () => {
    window.print();
  };

  // Sub-Editors Helpers
  const updateTitle = (val: string) => {
    setPaper({ ...paper, title: val });
  };

  const updatePaperType = (val: string) => {
    setPaper({ ...paper, paperType: val });
  };

  const updateMetaField = (field: keyof PaperData, val: string) => {
    setPaper({ ...paper, [field]: val });
  };

  // Author List mutation helper
  const addAuthor = () => {
    const nextAuthors = [...paper.authors, "New Author"];
    const nextAssoc = [...(paper.authorAssociation || [])];
    nextAssoc.push({ authorIndex: nextAuthors.length - 1, affiliationIndices: [0] });
    setPaper({
      ...paper,
      authors: nextAuthors,
      authorAssociation: nextAssoc
    });
  };

  const removeAuthor = (index: number) => {
    if (paper.authors.length <= 1) return;
    const nextAuthors = paper.authors.filter((_, i) => i !== index);
    // Shift associations and filter out index
    const nextAssoc = (paper.authorAssociation || [])
      .filter((a) => a.authorIndex !== index)
      .map((a) => {
        if (a.authorIndex > index) {
          return { ...a, authorIndex: a.authorIndex - 1 };
        }
        return a;
      });
    setPaper({
      ...paper,
      authors: nextAuthors,
      authorAssociation: nextAssoc
    });
  };

  const editAuthorName = (index: number, val: string) => {
    const nextAuthors = [...paper.authors];
    nextAuthors[index] = val;
    setPaper({ ...paper, authors: nextAuthors });
  };

  const editAuthorAffiliationLink = (authorIdx: number, affIdx: number, isActive: boolean) => {
    const nextAssoc = [...(paper.authorAssociation || [])];
    const itemIdx = nextAssoc.findIndex(a => a.authorIndex === authorIdx);

    if (itemIdx >= 0) {
      let currentIndices = [...nextAssoc[itemIdx].affiliationIndices];
      if (isActive) {
        if (!currentIndices.includes(affIdx)) {
          currentIndices.push(affIdx);
        }
      } else {
        currentIndices = currentIndices.filter(i => i !== affIdx);
      }
      nextAssoc[itemIdx] = { ...nextAssoc[itemIdx], affiliationIndices: currentIndices.sort() };
    } else if (isActive) {
      nextAssoc.push({ authorIndex: authorIdx, affiliationIndices: [affIdx] });
    }

    setPaper({ ...paper, authorAssociation: nextAssoc });
  };

  // Affiliation mutation helper
  const addAffiliation = () => {
    setPaper({ ...paper, affiliations: [...paper.affiliations, "New Department, New University"] });
  };

  const removeAffiliation = (index: number) => {
    if (paper.affiliations.length <= 1) return;
    const nextAff = paper.affiliations.filter((_, i) => i !== index);
    // Shift author associations to adjust for index deletion
    const nextAssoc = (paper.authorAssociation || []).map(a => {
      let currentIdxs = a.affiliationIndices.map(val => {
        if (val === index) return -1;
        if (val > index) return val - 1;
        return val;
      }).filter(val => val !== -1);
      return { ...a, affiliationIndices: currentIdxs };
    });
    setPaper({ ...paper, affiliations: nextAff, authorAssociation: nextAssoc });
  };

  const editAffiliationText = (index: number, val: string) => {
    const nextAff = [...paper.affiliations];
    nextAff[index] = val;
    setPaper({ ...paper, affiliations: nextAff });
  };

  // Sections helpers
  const addSection = () => {
    setPaper({
      ...paper,
      sections: [...paper.sections, { heading: "New Section", body: "Insert content here..." }]
    });
  };

  const removeSection = (idx: number) => {
    setPaper({
      ...paper,
      sections: paper.sections.filter((_, i) => i !== idx)
    });
  };

  const editSectionHeading = (idx: number, val: string) => {
    const nextSec = [...paper.sections];
    nextSec[idx] = { ...nextSec[idx], heading: val };
    setPaper({ ...paper, sections: nextSec });
  };

  const editSectionBody = (idx: number, val: string) => {
    const nextSec = [...paper.sections];
    nextSec[idx] = { ...nextSec[idx], body: val };
    setPaper({ ...paper, sections: nextSec });
  };

  // References helpers
  const addReference = () => {
    setPaper({
      ...paper,
      references: [...paper.references, "Author, A. B. (2026). Title of Article. Journal of Nature, 10(1), 1-12."]
    });
  };

  const removeReference = (idx: number) => {
    setPaper({
      ...paper,
      references: paper.references.filter((_, i) => i !== idx)
    });
  };

  const editReferenceText = (idx: number, val: string) => {
    const nextRefs = [...paper.references];
    nextRefs[idx] = val;
    setPaper({ ...paper, references: nextRefs });
  };

  // Table mutation helpers
  const addTable = () => {
    const newTable: PaperTable = {
      id: "tbl_" + Math.random().toString(36).substring(2, 9),
      caption: "Table " + ((paper.tables?.length || 0) + 1) + ": Custom Parameters",
      headers: ["Parameter", "Control", "Experimental"],
      rows: [
        ["Sample Metric", "0.0", "0.0"],
        ["Relative Target", "1.0", "1.0"]
      ],
      sectionIndex: 0
    };
    setPaper({
      ...paper,
      tables: [...(paper.tables || []), newTable]
    });
  };

  const removeTable = (tIdx: number) => {
    const nextTbl = (paper.tables || []).filter((_, idx) => idx !== tIdx);
    setPaper({ ...paper, tables: nextTbl });
  };

  const editTableCaption = (tIdx: number, val: string) => {
    const nextTbl = [...(paper.tables || [])];
    nextTbl[tIdx] = { ...nextTbl[tIdx], caption: val };
    setPaper({ ...paper, tables: nextTbl });
  };

  const editTableSectionIndex = (tIdx: number, secIdx: number | undefined) => {
    const nextTbl = [...(paper.tables || [])];
    nextTbl[tIdx] = { ...nextTbl[tIdx], sectionIndex: secIdx };
    setPaper({ ...paper, tables: nextTbl });
  };

  const editTableHeader = (tIdx: number, hIdx: number, val: string) => {
    const nextTbl = [...(paper.tables || [])];
    const nextHdr = [...nextTbl[tIdx].headers];
    nextHdr[hIdx] = val;
    nextTbl[tIdx] = { ...nextTbl[tIdx], headers: nextHdr };
    setPaper({ ...paper, tables: nextTbl });
  };

  const editTableCell = (tIdx: number, rIdx: number, cIdx: number, val: string) => {
    const nextTbl = [...(paper.tables || [])];
    const nextRows = nextTbl[tIdx].rows.map((row, r) => 
      r === rIdx ? row.map((cell, c) => c === cIdx ? val : cell) : row
    );
    nextTbl[tIdx] = { ...nextTbl[tIdx], rows: nextRows };
    setPaper({ ...paper, tables: nextTbl });
  };

  const addTableColumn = (tIdx: number) => {
    const nextTbl = [...(paper.tables || [])];
    const tbl = nextTbl[tIdx];
    const nextHdr = [...tbl.headers, `Hdr ${tbl.headers.length + 1}`];
    const nextRows = tbl.rows.map(row => [...row, ""]);
    nextTbl[tIdx] = { ...tbl, headers: nextHdr, rows: nextRows };
    setPaper({ ...paper, tables: nextTbl });
  };

  const removeTableColumn = (tIdx: number, cIdx: number) => {
    const nextTbl = [...(paper.tables || [])];
    const tbl = nextTbl[tIdx];
    if (tbl.headers.length <= 1) return;
    const nextHdr = tbl.headers.filter((_, idx) => idx !== cIdx);
    const nextRows = tbl.rows.map(row => row.filter((_, idx) => idx !== cIdx));
    nextTbl[tIdx] = { ...tbl, headers: nextHdr, rows: nextRows };
    setPaper({ ...paper, tables: nextTbl });
  };

  const addTableRow = (tIdx: number) => {
    const nextTbl = [...(paper.tables || [])];
    const tbl = nextTbl[tIdx];
    const newRow = Array(tbl.headers.length).fill("");
    nextTbl[tIdx] = { ...tbl, rows: [...tbl.rows, newRow] };
    setPaper({ ...paper, tables: nextTbl });
  };

  const removeTableRow = (tIdx: number, rIdx: number) => {
    const nextTbl = [...(paper.tables || [])];
    const tbl = nextTbl[tIdx];
    if (tbl.rows.length <= 1) return;
    const nextRows = tbl.rows.filter((_, idx) => idx !== rIdx);
    nextTbl[tIdx] = { ...tbl, rows: nextRows };
    setPaper({ ...paper, tables: nextTbl });
  };

  // Figure/Image mutation helpers
  const addFigure = () => {
    const newFig: PaperImage = {
      id: "fig_" + Math.random().toString(36).substring(2, 9),
      caption: "Figure " + ((paper.images?.length || 0) + 1) + ": Expression Ratios",
      description: "",
      chartType: "bar",
      chartData: [
        { label: "Group A", value: 30 },
        { label: "Group B", value: 45 },
        { label: "Ctrl", value: 10 }
      ],
      sectionIndex: 0
    };
    setPaper({
      ...paper,
      images: [...(paper.images || []), newFig]
    });
  };

  const addBlankImageFigure = () => {
    const newFig: PaperImage = {
      id: "fig_" + Math.random().toString(36).substring(2, 9),
      caption: "Figure " + ((paper.images?.length || 0) + 1) + ": Schematic Diagram / Image Specimen",
      description: "",
      chartType: "",
      chartData: [],
      sectionIndex: 0
    };
    setPaper({
      ...paper,
      images: [...(paper.images || []), newFig]
    });
  };

  const removeFigure = (fIdx: number) => {
    const nextImgs = (paper.images || []).filter((_, idx) => idx !== fIdx);
    setPaper({ ...paper, images: nextImgs });
  };

  const editFigureCaption = (fIdx: number, val: string) => {
    const nextImgs = [...(paper.images || [])];
    nextImgs[fIdx] = { ...nextImgs[fIdx], caption: val };
    setPaper({ ...paper, images: nextImgs });
  };

  const editFigureDescription = (fIdx: number, val: string) => {
    const nextImgs = [...(paper.images || [])];
    nextImgs[fIdx] = { ...nextImgs[fIdx], description: val };
    setPaper({ ...paper, images: nextImgs });
  };

  const editFigureSectionIndex = (fIdx: number, secIdx: number | undefined) => {
    const nextImgs = [...(paper.images || [])];
    nextImgs[fIdx] = { ...nextImgs[fIdx], sectionIndex: secIdx };
    setPaper({ ...paper, images: nextImgs });
  };

  const editFigureChartType = (fIdx: number, val: "bar" | "line" | "pie" | "") => {
    const nextImgs = [...(paper.images || [])];
    nextImgs[fIdx] = { ...nextImgs[fIdx], chartType: val };
    setPaper({ ...paper, images: nextImgs });
  };

  const editFigureChartData = (fIdx: number, dIdx: number, val: number) => {
    const nextImgs = [...(paper.images || [])];
    const data = [...(nextImgs[fIdx].chartData || [])];
    data[dIdx] = { ...data[dIdx], value: val };
    nextImgs[fIdx] = { ...nextImgs[fIdx], chartData: data };
    setPaper({ ...paper, images: nextImgs });
  };

  const editFigureChartLabel = (fIdx: number, dIdx: number, val: string) => {
    const nextImgs = [...(paper.images || [])];
    const data = [...(nextImgs[fIdx].chartData || [])];
    data[dIdx] = { ...data[dIdx], label: val };
    nextImgs[fIdx] = { ...nextImgs[fIdx], chartData: data };
    setPaper({ ...paper, images: nextImgs });
  };

  const addFigureChartRow = (fIdx: number) => {
    const nextImgs = [...(paper.images || [])];
    const data = [...(nextImgs[fIdx].chartData || []), { label: "New Node", value: 10 }];
    nextImgs[fIdx] = { ...nextImgs[fIdx], chartData: data };
    setPaper({ ...paper, images: nextImgs });
  };

  const removeFigureChartRow = (fIdx: number, dIdx: number) => {
    const nextImgs = [...(paper.images || [])];
    const data = (nextImgs[fIdx].chartData || []).filter((_, idx) => idx !== dIdx);
    nextImgs[fIdx] = { ...nextImgs[fIdx], chartData: data };
    setPaper({ ...paper, images: nextImgs });
  };

  // Map Preset config details
  const activePreset = JOURNAL_PRESETS[journal] || JOURNAL_PRESETS.JNS;

  // Colors config details matching journal active preset
  const accentColorHex = activePreset.starColorHex;
  const lightBgClass = 
    journal === "JNS" ? "bg-slate-50/70 text-slate-900 border-l-4 border-blue-600" :
    journal === "JBS" ? "bg-red-50/40 text-red-950 border-l-4 border-red-600" :
    "bg-emerald-50/45 text-emerald-950 border-l-4 border-emerald-600";

  // Parses inline formatting such as Bold, Italic, code highlights, and links
  const parseInlineStyles = (inlineText: string): React.ReactNode[] => {
    if (!inlineText) return [];
    const regex = /(\*\*\*.*?\*\*\*|\*\*_.*?_\*\*|\*\*.*?\*\*|\*.*?\*|_.*?_|`.*?`|https?:\/\/[^\s]+)/g;
    const parts = inlineText.split(regex);
    return parts.map((part, index) => {
      if (part.startsWith("***") && part.endsWith("***")) {
        return <strong key={index} className="font-bold italic">{part.slice(3, -3)}</strong>;
      }
      if (part.startsWith("**_") && part.endsWith("_**")) {
        return <strong key={index} className="font-bold italic">{part.slice(3, -3)}</strong>;
      }
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index} className="font-bold">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        return <em key={index} className="italic">{part.slice(1, -1)}</em>;
      }
      if (part.startsWith("_") && part.endsWith("_")) {
        return <em key={index} className="italic">{part.slice(1, -1)}</em>;
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return <code key={index} className="font-mono bg-slate-100 px-1 py-0.5 rounded text-[90%]">{part.slice(1, -1)}</code>;
      }
      if (part.startsWith("http://") || part.startsWith("https://")) {
        return <a key={index} href={part} target="_blank" rel="noreferrer" className="text-indigo-700 hover:underline break-all">{part}</a>;
      }
      return part;
    });
  };

  // Parses section text to render subheadings, bullets, numbered lists, and paragraphs with inline bold/italic
  const renderFormattedBody = (bodyText: string, isContinuation: boolean = false) => {
    if (!bodyText) return null;
    
    const normalizedText = bodyText.replace(/\\n/g, "\n");
    const lines = normalizedText.split(/\n/);
    const elements: React.ReactNode[] = [];
    
    let currentListItems: string[] = [];
    let currentListType: "ul" | "ol" | null = null;
    
    const flushList = (key: string | number) => {
      if (currentListItems.length === 0) return;
      if (currentListType === "ul") {
        elements.push(
          <ul key={`ul-${key}`} className="my-2 space-y-1 text-left font-serif-body text-[1em] select-all list-none pl-1">
            {currentListItems.map((item, i) => (
              <li key={i} className="leading-relaxed text-slate-800 flex items-start">
                <span className="text-slate-900 mr-2 shrink-0 select-none">•</span>
                <span className="flex-1">{parseInlineStyles(item)}</span>
              </li>
            ))}
          </ul>
        );
      } else if (currentListType === "ol") {
        elements.push(
          <ol key={`ol-${key}`} className="my-2 space-y-1 text-left font-serif-body text-[1em] select-all list-none pl-1">
            {currentListItems.map((item, i) => (
              <li key={i} className="leading-relaxed text-slate-800 flex items-start">
                <span className="font-bold text-slate-800 mr-2 shrink-0 select-none">{i + 1}.</span>
                <span className="flex-1">{parseInlineStyles(item)}</span>
              </li>
            ))}
          </ol>
        );
      }
      currentListItems = [];
      currentListType = null;
    };
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      
      if (!trimmed) {
        if (currentListType) flushList(i);
        continue;
      }
      
      const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
      if (headingMatch) {
        if (currentListType) flushList(i);
        const level = headingMatch[1].length;
        const text = headingMatch[2];
        
        let headingClassName = "";
        let inlineStyle: React.CSSProperties = {};
        
        if (level === 1 || level === 2) {
          headingClassName = "font-serif-logo text-slate-950 mt-6 mb-2.5 border-b-2 border-slate-200 pb-1.5 text-left tracking-tight select-all font-black";
          inlineStyle = { fontSize: "1.45rem", fontWeight: "900", color: accentColorHex };
        } else if (level === 3) {
          headingClassName = "font-serif-logo text-slate-950 mt-5 mb-2 text-left tracking-tight select-all font-extrabold";
          inlineStyle = { fontSize: "1.32rem", fontWeight: "850", color: accentColorHex };
        } else if (level === 4) {
          headingClassName = "font-sans text-slate-900 mt-4 mb-2 text-left tracking-tight select-all font-extrabold";
          inlineStyle = { fontSize: "1.2rem", fontWeight: "800" };
        } else {
          headingClassName = "font-sans text-slate-850 mt-3.5 mb-1.5 text-left select-all font-bold";
          inlineStyle = { fontSize: "1.1rem", fontWeight: "750" };
        }

        elements.push(
          <div key={`heading-pkg-${i}`} className="w-full">
            <h4 className={headingClassName} style={inlineStyle}>
              {parseInlineStyles(text)}
            </h4>
          </div>
        );
        continue;
      }
      
      // Auto-subheading solver: matches bold tags, numbered formats (e.g. 1.2., 4.1.3), or uppercase title blocks
      const cleanSub = trimmed.replace(/[\*_\s:]+$/g, "").replace(/^[\*_\s]+/g, "");
      const isAutoSubheading = 
        ((trimmed.startsWith("**") && trimmed.includes("**", 2)) && trimmed.length < 90) ||
        (/^(?:\d+\.)+\d*\s+[A-Za-z]/i.test(cleanSub) && cleanSub.length < 90) ||
        (/^[A-Z0-9\s\-\/&:\.,()\[\]]{3,70}$/.test(trimmed) && trimmed.length < 70 && trimmed === trimmed.toUpperCase() && !trimmed.endsWith(".") && trimmed.length > 3);

      if (isAutoSubheading) {
        if (currentListType) flushList(i);
        let cleanText = trimmed
          .replace(/^\*\*+/, "")
          .replace(/\*\*+$/, "")
          .replace(/^__+/, "")
          .replace(/__+$/, "")
          .replace(/^##+\s*/, "");
        elements.push(
          <h4 
            key={`auto-heading-${i}`} 
            className="font-serif-logo text-slate-950 mt-5.5 mb-2 text-left tracking-tight select-all font-black" 
            style={{ fontSize: "1.32rem", fontWeight: "900", color: accentColorHex }}
          >
            {parseInlineStyles(cleanText)}
          </h4>
        );
        continue;
      }
      
      const bulletMatch = line.match(/^\s*[-*+•]\s+(.*)$/);
      if (bulletMatch) {
        if (currentListType && currentListType !== "ul") {
          flushList(i);
        }
        currentListType = "ul";
        currentListItems.push(bulletMatch[1]);
        continue;
      }
      
      const numberMatch = line.match(/^\s*(\d+)[\.)]\s+(.*)$/);
      if (numberMatch) {
         if (currentListType && currentListType !== "ol") {
           flushList(i);
         }
         currentListType = "ol";
         currentListItems.push(numberMatch[2]);
         continue;
      }
      
      if (currentListType) {
        if (line.startsWith("    ") || line.startsWith("\t")) {
          currentListItems[currentListItems.length - 1] += " " + trimmed;
          continue;
        } else {
          flushList(i);
        }
      }
      
      elements.push(
        <p key={i} className="leading-relaxed select-all my-1 text-justify font-serif-body text-[1.02em]">
          {parseInlineStyles(trimmed)}
        </p>
      );
    }
    
    if (currentListType) {
      flushList("end");
    }
    
    return <div className="space-y-1.5">{elements}</div>;
  };

  // Generates authors formatted with high script indices for HTML
  const renderAuthorListString = () => {
    const tAuthors = paper.titleAuthors || paper.authors || [];
    return tAuthors.map((author, index) => {
      const assoc = paper.authorAssociation?.find(a => a.authorIndex === index);
      const indices = assoc ? assoc.affiliationIndices.map(ai => ai + 1).join(",") : "";
      return (
        <span key={index} className="inline-block mr-2 text-black font-semibold font-serif">
          {author}
          {indices && (
            <sup className="text-[10px] font-sans font-bold text-gray-500 pl-0.5 select-none">
              {indices}
            </sup>
          )}
          {index < tAuthors.length - 1 ? ", " : ""}
        </span>
      );
    });
  };

  // Render high-fidelity SVG chart with ZERO physical dependencies
  const renderCustomVectorChart = (img: PaperImage) => {
    const data = img.chartData || [];
    if (data.length === 0) return null;
    
    const values = data.map(d => Number(d.value) || 0);
    const maxVal = Math.max(...values, 1) * 1.15; // padding for labels
    
    if (img.chartType === "bar") {
      return (
        <svg className="w-full h-[150px]" viewBox="0 0 300 150">
          <g stroke="#f1f5f9" strokeWidth="1">
            <line x1="30" y1="20" x2="280" y2="20" />
            <line x1="30" y1="60" x2="280" y2="60" />
            <line x1="30" y1="100" x2="280" y2="100" />
          </g>
          <line x1="30" y1="120" x2="280" y2="120" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="30" y1="10" x2="30" y2="120" stroke="#cbd5e1" strokeWidth="1.5" />
          
          {data.map((item, idx) => {
            const width = 24;
            const gap = (240 - width * data.length) / (data.length + 1);
            const x = 30 + gap + idx * (width + gap);
            const barHeight = (item.value / maxVal) * 105;
            const y = 120 - barHeight;
            
            return (
              <g key={idx} className="group cursor-pointer">
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={barHeight}
                  fill={accentColorHex}
                  rx={2}
                  className="transition-all duration-300 hover:opacity-85"
                />
                <text
                  x={x + width / 2}
                  y={y - 5}
                  textAnchor="middle"
                  className="text-[8px] font-mono font-bold fill-slate-700"
                >
                  {item.value}
                </text>
                <text
                  x={x + width / 2}
                  y={133}
                  textAnchor="middle"
                  className="text-[7.5px] font-sans font-bold fill-slate-450 truncate"
                  style={{ maxWidth: `${width + 4}px` }}
                >
                  {item.label}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }
    
    if (img.chartType === "line") {
      const points = data.map((item, idx) => {
        const step = 220 / (data.length - 1 || 1);
        const x = 40 + idx * step;
        const y = 120 - (item.value / maxVal) * 100;
        return { x, y, label: item.label, value: item.value };
      });
      
      const pathD = points.reduce((acc, p, idx) => {
        return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
      }, "");
      
      return (
        <svg className="w-full h-[150px]" viewBox="0 0 300 150">
          <g stroke="#f1f5f9" strokeWidth="1">
            <line x1="30" y1="20" x2="280" y2="20" />
            <line x1="30" y1="70" x2="280" y2="70" />
            <line x1="30" y1="120" x2="280" y2="120" />
          </g>
          <line x1="30" y1="120" x2="280" y2="120" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="30" y1="10" x2="30" y2="120" stroke="#cbd5e1" strokeWidth="1.5" />
          
          {points.length > 0 && (
            <path
              d={pathD}
              fill="none"
              stroke={accentColorHex}
              strokeWidth="2.5"
              strokeLinecap="round"
              className="transition-all duration-500"
            />
          )}
          
          {points.map((p, idx) => (
            <g key={idx} className="group cursor-pointer">
              <circle
                cx={p.x}
                cy={p.y}
                r="4.5"
                fill="#ffffff"
                stroke={accentColorHex}
                strokeWidth="2.5"
              />
              <text
                x={p.x}
                y={p.y - 7}
                textAnchor="middle"
                className="text-[8px] font-mono font-bold"
                fill={accentColorHex}
              >
                {p.value}
              </text>
              <text
                x={p.x}
                y={134}
                textAnchor="middle"
                className="text-[7.5px] font-sans font-semibold fill-slate-400"
              >
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      );
    }
    
    if (img.chartType === "pie") {
      return (
        <div className="w-full h-full flex flex-col justify-center items-center px-4 space-y-4 py-2">
          <div className="w-full flex h-6 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            {data.map((item, idx) => {
              const sumVal = values.reduce((s, c) => s + c, 0);
              const percentage = Math.round((item.value / (sumVal || 1)) * 100);
              const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];
              const bg = colors[idx % colors.length];
              return (
                <div
                  key={idx}
                  style={{ width: `${percentage}%`, backgroundColor: bg }}
                  className="h-full relative flex items-center justify-center text-[8px] font-mono text-white transition-all overflow-hidden font-bold"
                  title={`${item.label}: ${item.value}`}
                >
                  {percentage > 10 ? `${percentage}%` : ""}
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-left w-full">
            {data.map((item, idx) => {
              const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];
              const bg = colors[idx % colors.length];
              return (
                <div key={idx} className="flex items-center space-x-2 text-[10px]">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: bg }}></div>
                  <span className="font-semibold text-slate-700 shrink-0 capitalize">{item.label}</span>
                  <span className="text-slate-400 font-mono font-medium">({item.value})</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    return null;
  };

  // Unified, high-fidelity LaTeX/booktabs style academic table
  const renderAcademicTable = (tbl: PaperTable, secIdx: number, tIdx: number, isSupplementary: boolean = false) => {
    const tableLabel = isSupplementary ? `Table S${tIdx + 1}` : `Table ${tIdx + 1}`;
    return (
      <div key={tbl.id || tIdx} className="my-5 break-inside-avoid select-text font-serif w-full text-left">
        {/* Table Label & Title Block - centered or left-aligned */}
        <p className="font-serif-logo font-bold text-[11px] text-slate-900 leading-tight mb-2 tracking-wide uppercase">
          <span className="font-extrabold mr-1.5" style={{ color: accentColorHex }}>{tableLabel}.</span>
          <span className="font-sans font-medium text-slate-700 lowercase first-letter:uppercase italic">{tbl.caption}</span>
        </p>
        
        {/* Three-Line LaTeX Style Table (Unified Screen & Print) */}
        <div className="w-full border-t-2 border-b-2 border-slate-900 py-0.5">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px] border-collapse leading-normal font-sans">
              <thead>
                <tr className="border-b border-slate-400 font-semibold text-slate-900">
                  {tbl.headers.map((hdr, hIdx) => (
                    <th key={hIdx} className="p-2 py-1.5 font-bold tracking-tight text-slate-900 text-left">{hdr}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                {tbl.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50/50 transition-colors">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="p-2 py-1.5 text-slate-800 font-normal leading-relaxed">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Renders a beautiful conceptual diagram schematic (flowchart, network, layout) dynamically
  const renderScientificSchematic = (img: PaperImage) => {
    const desc = ((img.description || "") + " " + (img.caption || "")).toLowerCase();
    const width = 500;
    const height = 190;
    
    // Choose theme color based on journal
    const themeColor = accentColorHex || "#0f172a";
    
    // 1. Neural Architecture / Classification Network Layout
    if (
      desc.includes("neural") || 
      desc.includes("cnn") || 
      desc.includes("network") || 
      desc.includes("layer") || 
      desc.includes("model") || 
      desc.includes("classification") ||
      desc.includes("architecture")
    ) {
      return (
        <div className="w-full relative flex flex-col items-center py-2 select-none">
          <svg className="w-full max-w-[420px] h-[155px]" viewBox={`0 0 ${width} ${height}`}>
            <defs>
              <pattern id="grid-net" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-net)" rx="10" />
            
            {/* Input Feature layer */}
            <rect x="25" y="45" width="80" height="100" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="65" y="32" textAnchor="middle" className="fill-slate-400 font-sans font-bold text-[9px] uppercase tracking-wider">Input Specimen</text>
            <text x="65" y="100" textAnchor="middle" className="fill-slate-600 font-sans font-semibold text-[10px]">Taxa Vector</text>
            
            {/* Layers Connection Lines and arrows */}
            <g stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" opacity="0.6">
              <line x1="105" y1="95" x2="160" y2="65" />
              <line x1="105" y1="95" x2="160" y2="125" />
              <line x1="210" y1="65" x2="275" y2="95" />
              <line x1="210" y1="125" x2="275" y2="95" />
              <line x1="335" y1="95" x2="400" y2="95" />
            </g>

            {/* Neural Net Nodes / Hidden Convolution units */}
            <rect x="160" y="42" width="50" height="42" rx="6" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
            <text x="185" y="67" textAnchor="middle" className="fill-blue-700 font-sans font-bold text-[10px]">Conv2D</text>
            
            <rect x="160" y="105" width="50" height="42" rx="6" fill="#f5f3ff" stroke="#8b5cf6" strokeWidth="1.5" />
            <text x="185" y="130" textAnchor="middle" className="fill-purple-700 font-sans font-bold text-[10px]">Pooling</text>
            
            {/* Latent representation */}
            <circle cx="305" cy="95" r="30" fill="#f0fdf4" stroke="#22c55e" strokeWidth="1.5" />
            <text x="305" y="98" textAnchor="middle" className="fill-emerald-800 font-sans font-bold text-[10px]">Latent</text>

            {/* Output classification block */}
            <rect x="400" y="70" width="80" height="50" rx="6" fill="#fff7ed" stroke="#f97316" strokeWidth="1.5" />
            <text x="440" y="95" textAnchor="middle" className="fill-orange-900 font-sans font-bold text-[10px]">Class Logit</text>
            <text x="440" y="110" textAnchor="middle" className="fill-orange-600 font-sans text-[8px] uppercase tracking-wide">Softmax</text>
          </svg>
          <div className="text-[9px] font-sans font-bold text-slate-400 mt-2.5 select-none uppercase tracking-widest bg-slate-100/60 px-3 py-1 rounded-full border border-slate-200">
            💻 Neural Architecture Diagram
          </div>
        </div>
      );
    } 
    // 2. Sequential Process / Pipeline Workflow
    else if (
      desc.includes("flow") || 
      desc.includes("process") || 
      desc.includes("workflow") || 
      desc.includes("method") || 
      desc.includes("pipeline") || 
      desc.includes("stage") || 
      desc.includes("step")
    ) {
      return (
        <div className="w-full relative flex flex-col items-center py-2 select-none">
          <svg className="w-full max-w-[420px] h-[155px]" viewBox={`0 0 ${width} ${height}`}>
            <rect width="100%" height="100%" fill="#fafafb" rx="10" />
            
            {/* Grid Line axis */}
            <line x1="15" y1="95" x2="485" y2="95" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4 4" />
            
            {/* Step 1 */}
            <rect x="20" y="60" width="105" height="70" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="21" y="61" width="103" height="22" rx="6" fill="#f1f5f9" />
            <text x="72.5" y="76" textAnchor="middle" className="fill-slate-600 font-sans font-black text-[9px] uppercase tracking-wider">01 . Prepare</text>
            <text x="72.5" y="105" textAnchor="middle" className="fill-slate-800 font-sans font-bold text-[10px]">Input Draft</text>
            
            {/* Connective Line 1 */}
            <path d="M 125 95 L 175 95" stroke="#94a3b8" strokeWidth="1.5" fill="none" strokeDasharray="none" />
            <polygon points="175,95 168,91 168,99" fill="#94a3b8" />
            
            {/* Step 2 */}
            <rect x="185" y="60" width="115" height="70" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
            <rect x="186" y="61" width="113" height="22" rx="6" fill="#dbeafe" />
            <text x="242.5" y="76" textAnchor="middle" className="fill-blue-700 font-sans font-black text-[9px] uppercase tracking-wider">02 . Process</text>
            <text x="242.5" y="105" textAnchor="middle" className="fill-blue-900 font-sans font-bold text-[10px]">AI Refinement</text>
            
            {/* Connective Line 2 */}
            <path d="M 300 95 L 350 95" stroke="#94a3b8" strokeWidth="1.5" fill="none" />
            <polygon points="350,95 343,91 343,99" fill="#94a3b8" />
            
            {/* Step 3 */}
            <rect x="360" y="60" width="120" height="70" rx="8" fill="#f0fdf4" stroke="#22c55e" strokeWidth="1.5" />
            <rect x="361" y="61" width="118" height="22" rx="6" fill="#dcfce7" />
            <text x="420" y="76" textAnchor="middle" className="fill-emerald-700 font-sans font-black text-[9px] uppercase tracking-wider">03 . Output</text>
            <text x="420" y="105" textAnchor="middle" className="fill-emerald-950 font-sans font-bold text-[10px]">Typeset Print</text>
          </svg>
          <div className="text-[9px] font-sans font-bold text-slate-400 mt-2.5 select-none uppercase tracking-widest bg-slate-100/60 px-3 py-1 rounded-full border border-slate-200">
            🔄 Pipeline Process Diagram
          </div>
        </div>
      );
    } 
    // 3. System Components Block / Architecture Schematics
    else {
      return (
        <div className="w-full relative flex flex-col items-center py-2 select-none">
          <svg className="w-full max-w-[420px] h-[155px]" viewBox={`0 0 ${width} ${height}`}>
            <rect width="100%" height="100%" fill="#fbfcfd" rx="10" stroke="#f1f5f9" strokeWidth="1" />
            <circle cx="250" cy="95" r="62" fill="#fff" stroke={themeColor} strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
            
            {/* Core engine Box */}
            <rect x="175" y="70" width="150" height="52" rx="8" fill="#ffffff" stroke={themeColor} strokeWidth="1.8" className="shadow-xs" />
            <text x="250" y="93" textAnchor="middle" className="font-sans font-black text-[11px] uppercase tracking-wide" style={{ fill: themeColor }}>System Engine</text>
            <text x="250" y="109" textAnchor="middle" className="fill-slate-500 font-sans text-[8.5px]">Functional Coordinator</text>

            {/* Input Vector Line */}
            <path d="M 35 95 L 165 95" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="3 3" />
            <polygon points="165,95 158,91 158,99" fill="#cbd5e1" />
            <rect x="35" y="80" width="50" height="30" rx="4" fill="#fafafa" stroke="#e2e8f0" strokeWidth="1" />
            <text x="60" y="98" textAnchor="middle" className="fill-slate-500 font-sans text-[8.5px] font-bold">DRAFT</text>

            {/* Output Vector Line */}
            <path d="M 335 95 L 465 95" stroke="#cbd5e1" strokeWidth="1.2" />
            <polygon points="465,95 458,91 458,99" fill="#cbd5e1" />
            <rect x="415" y="80" width="50" height="30" rx="4" fill="#fafafa" stroke="#e2e8f0" strokeWidth="1" />
            <text x="440" y="98" textAnchor="middle" className="fill-slate-500 font-sans text-[8.5px] font-bold">TYPESET</text>
          </svg>
          <div className="text-[9px] font-sans font-bold text-slate-400 mt-2.5 select-none uppercase tracking-widest bg-slate-100/60 px-3 py-1 rounded-full border border-slate-200">
            📊 System Component Architecture
          </div>
        </div>
      );
    }
  };

  // Unified, high-fidelity academic figure card and caption block
  const renderAcademicFigure = (img: PaperImage, secIdx: number, iIdx: number, isSupplementary: boolean = false) => {
    const hasUrl = !!img.url;
    const hasChart = !!(img.chartType && img.chartData && img.chartData.length > 0);
    const figLabel = isSupplementary ? `Figure S${iIdx + 1}` : (img.caption || `Figure ${iIdx + 1}`);

    const isDummyDesc = (desc?: string) => {
      if (!desc) return true;
      const d = desc.trim().toLowerCase();
      return (
        d === "" ||
        d.includes("autonomous high-fidelity graphic") ||
        d.includes("research chart, diagram") ||
        d.includes("experimental illustration") ||
        d.includes("experimental conceptual workflow") ||
        d.includes("biological data and metric") ||
        d.includes("dummy") ||
        d.includes("placeholder")
      );
    };

    const displayDescription = isDummyDesc(img.description) ? "" : img.description;

    return (
      <div key={img.id || iIdx} className="my-6 break-inside-avoid flex flex-col items-center w-full">
        {/* Figure Frame - clean minimal background */}
        <div className="w-full bg-slate-50/50 border border-slate-150 rounded-xl p-5 flex flex-col items-center justify-center min-h-[190px] hover:bg-slate-100/50 transition-colors duration-200 animate-fade-in">
          {hasUrl ? (
            <img 
              src={img.url} 
              className="max-w-full max-h-[250px] object-contain rounded border border-slate-200 bg-white p-1" 
              alt={figLabel} 
              referrerPolicy="no-referrer"
            />
          ) : hasChart ? (
            <div className="w-full relative py-1">
              {renderCustomVectorChart(img)}
            </div>
          ) : (
            <div className="w-full relative py-1">
              {renderScientificSchematic(img)}
            </div>
          )}
        </div>
        
        {/* Scientific Figure Caption (Below the Figure) */}
        <p className="font-serif-logo text-[11px] text-slate-705 leading-relaxed mt-2.5 px-4 text-center">
          <span className="text-slate-900 font-extrabold uppercase mr-1" style={{ color: accentColorHex }}>{figLabel}.</span>
          {displayDescription && (
            <span className="font-normal font-serif-body text-slate-600 italic select-text">{displayDescription}</span>
          )}
        </p>
      </div>
    );
  };

  // Switch workspace target
  const handleSelectProject = (proj: Project) => {
    setActiveProjectId(proj.id);
    setPaper(proj.paperData);
    setJournal(proj.journal);
    setCurrentView("formatter");
  };

  // Add a new project
  const handleCreateProject = () => {
    const newId = "project_" + Math.random().toString(36).substring(2, 9);
    const newProject: Project = {
      id: newId,
      name: "New Draft Manuscript " + (projects.length + 1),
      date: new Date().toLocaleDateString(),
      journal: "JNS",
      paperData: {
        title: "New Draft Manuscript Title",
        paperType: "RESEARCH PAPER",
        authors: ["Samreen", "Syed Rizwan Abbas"],
        affiliations: ["Department of Plant Sciences, KIU, Gilgit"],
        authorAssociation: [{ authorIndex: 0, affiliationIndices: [0] }],
        abstract: "Paste your abstract draft details here...",
        keywords: ["Keywords", "Draft"],
        sections: [
          { heading: "Introduction", body: "Draft introduction content goes here" }
        ],
        references: []
      }
    };
    
    setProjects(prev => {
      const next = [newProject, ...prev];
      saveProjectsToLocalStorage(next);
      return next;
    });
    
    setActiveProjectId(newId);
    setPaper(newProject.paperData);
    setJournal(newProject.journal);
    setCurrentView("formatter");
  };

  // Delete project draft
  const handleDeleteProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (projects.length <= 1) {
      alert("You must keep at least one project in your database!");
      return;
    }
    const nextProjs = projects.filter(p => p.id !== id);
    setProjects(nextProjs);
    saveProjectsToLocalStorage(nextProjs);
    
    if (id === activeProjectId) {
      const fallback = nextProjs[0];
      setActiveProjectId(fallback.id);
      setPaper(fallback.paperData);
      setJournal(fallback.journal);
    }
  };

  // Projects Master-Detail Screen Render
  const renderProjectsView = () => {
    const selectedProj = projects.find(p => p.id === activeProjectId) || projects[0];
    const itemPaperObj = selectedProj?.paperData || paper;
    
    const tablesCount = itemPaperObj.tables?.length || 0;
    const imagesCount = itemPaperObj.images?.length || 0;

    return (
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 py-4 px-2 sm:px-6">
        
        {/* LEFT COLUMN: LIST PANEL */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex justify-between items-center select-none">
            <div>
              <h2 className="text-md font-bold tracking-tight text-slate-900">Academic Projects</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Workspace Repository ({projects.length})</p>
            </div>
            
            <button
              onClick={handleCreateProject}
              className="px-3 py-1.5 bg-slate-900 text-white hover:bg-slate-800 text-[11px] font-bold rounded-lg transition-all flex items-center space-x-1 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Draft</span>
            </button>
          </div>

          <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
            {projects.map((proj) => {
              const isActive = proj.id === activeProjectId;
              const hasTbls = proj.paperData?.tables?.length || 0;
              const hasImgs = proj.paperData?.images?.length || 0;
              
              return (
                <div
                  key={proj.id}
                  onClick={() => setActiveProjectId(proj.id)}
                  className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? "border-slate-900 bg-white shadow-md relative" 
                      : "border-slate-200 bg-white hover:border-slate-350 hover:shadow-xs"
                  }`}
                >
                  {isActive && (
                    <div className="absolute top-3 right-3 flex h-2 w-2">
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-900"></span>
                    </div>
                  )}

                  <p className="text-[9px] font-mono font-bold text-slate-400 tracking-widest uppercase mb-1">
                    {proj.journal} Format Preset
                  </p>
                  
                  <h3 className="text-xs font-bold leading-snug text-slate-850 line-clamp-2 pr-4">
                    {proj.paperData?.title || proj.name || "Untitled Draft"}
                  </h3>
                  
                  <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-slate-50 text-[10px] text-slate-400 select-none">
                    <span>{proj.date}</span>
                    <span>•</span>
                    <span className="flex items-center space-x-0.5">
                      <FileSpreadsheet className="w-3 h-3 text-slate-400" />
                      <span>{hasTbls} tables</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-0.5">
                      <Layers className="w-3 h-3 text-slate-400" />
                      <span>{hasImgs} figures</span>
                    </span>
                  </div>

                  <div className="flex justify-end space-x-2 mt-3 select-none">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectProject(proj);
                      }}
                      className="px-2.5 py-1 text-[10px] font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded transition-all border border-indigo-100 flex items-center space-x-0.5 pointer-events-auto cursor-pointer"
                    >
                      <span>Load Workspace</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteProject(proj.id, e)}
                      disabled={projects.length <= 1}
                      className="p-1 text-slate-350 hover:text-red-650 hover:bg-red-50 disabled:opacity-30 rounded transition-all"
                      title="Delete draft project database"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: ACTIVE DETAIL OVERVIEW */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            
            {/* Active Details Header */}
            <div className="border-b border-slate-100 pb-5 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono font-bold bg-slate-900 text-white px-2 py-0.5 rounded tracking-wider uppercase select-none">
                  {selectedProj?.journal} COMPLIANT
                </span>
                <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded tracking-wider uppercase select-none">
                  {itemPaperObj.paperType || "RESEARCH PAPER"}
                </span>
              </div>
              
              <h1 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {itemPaperObj.title || "Untitled Paper"}
              </h1>

              {/* Author short link list */}
              <p className="text-xs text-slate-500 font-serif">
                By {itemPaperObj.authors.join(", ")}
              </p>
            </div>

            {/* Segment Selector Tabs */}
            <div className="flex border-b border-slate-100 text-xs font-semibold shrink-0 select-none scrollbar-none overflow-x-auto">
              <button
                onClick={() => setProjectDetailTab("meta")}
                className={`pb-2.5 px-4 tracking-tight border-b-2 transition-all cursor-pointer flex items-center space-x-1.5 ${
                  projectDetailTab === "meta"
                    ? "border-slate-900 text-slate-900"
                    : "border-transparent text-slate-400 hover:text-slate-600"
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Abstract Metas</span>
              </button>
              
              <button
                onClick={() => setProjectDetailTab("tables")}
                className={`pb-2.5 px-4 tracking-tight border-b-2 transition-all cursor-pointer flex items-center space-x-1.5 ${
                  projectDetailTab === "tables"
                    ? "border-slate-900 text-slate-900"
                    : "border-transparent text-slate-400 hover:text-slate-600"
                }`}
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Extracted Tables ({tablesCount})</span>
              </button>
              
              <button
                onClick={() => setProjectDetailTab("figures")}
                className={`pb-2.5 px-4 tracking-tight border-b-2 transition-all cursor-pointer flex items-center space-x-1.5 ${
                  projectDetailTab === "figures"
                    ? "border-slate-900 text-slate-900"
                    : "border-transparent text-slate-400 hover:text-slate-600"
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Extracted Figures & Charts ({imagesCount})</span>
              </button>
            </div>

            {/* Tab content panes */}
            <div className="space-y-4">
              
              {/* Tab 1: Metadata overview */}
              {projectDetailTab === "meta" && (
                <div className="space-y-5 py-2">
                  <div className="bg-slate-50 p-4 rounded-xl space-y-1.5 border border-slate-100">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider select-none">Abstract of the Work</h4>
                    <p className="text-xs sm:text-[13px] text-slate-650 leading-relaxed text-justify">
                      {itemPaperObj.abstract || "No abstract text loaded."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-100 space-y-1">
                      <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest select-none">Keywords</h4>
                      <p className="text-xs font-semibold text-slate-700">
                        {itemPaperObj.keywords.join(", ") || "None specified"}
                      </p>
                    </div>

                    <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-100 space-y-1">
                      <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest select-none">Digital Object Identifier (DOI)</h4>
                      <a href={itemPaperObj.doi} target="_blank" rel="noreferrer" className="text-xs font-semibold text-indigo-700 hover:underline block truncate select-all">
                        {itemPaperObj.doi || "Not published"}
                      </a>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100">
                    <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2 select-none">Affiliations Index Map</h4>
                    <ol className="list-decimal list-inside text-xs text-slate-650 space-y-1 font-serif">
                      {itemPaperObj.affiliations.map((aff, aIdx) => (
                        <li key={aIdx} className="pl-1 text-slate-700">
                          {aff}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              {/* Tab 2: Extracted Tables list */}
              {projectDetailTab === "tables" && (
                <div className="space-y-4 py-2">
                  {(!itemPaperObj.tables || itemPaperObj.tables.length === 0) ? (
                    <div className="text-center py-10 space-y-3 select-none">
                      <p className="text-3xl text-slate-350">📊</p>
                      <h4 className="text-xs font-bold text-slate-700">No tabular elements extracted yet</h4>
                      <p className="text-[10px] text-slate-400 max-w-[320px] mx-auto leading-relaxed">
                        To extract tables, upload a scientific document (Word, PDF, image, spreadsheet) inside our AI Typeset panel.
                      </p>
                    </div>
                  ) : (
                    itemPaperObj.tables.map((tbl, tIdx) => (
                      <div key={tbl.id || tIdx} className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                        <div className="flex justify-between items-center bg-slate-50 p-2 rounded-lg border border-slate-100 select-none">
                          <span className="text-[10px] font-bold text-slate-800 uppercase tracking-wide">
                            {tbl.caption || `Table ${tIdx + 1}`}
                          </span>
                          <span className="text-[9px] font-mono bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded">
                            Section Index: {tbl.sectionIndex !== undefined ? tbl.sectionIndex + 1 : "General"}
                          </span>
                        </div>
                        
                        <div className="overflow-x-auto rounded-lg border border-slate-150">
                          <table className="w-full text-left text-[11px] border-collapse">
                            <thead>
                              <tr className="bg-slate-50 border-b border-slate-150">
                                {tbl.headers.map((hdr, hIdx) => (
                                  <th key={hIdx} className="p-2 font-bold text-slate-700 tracking-tight">{hdr}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {tbl.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="border-b border-slate-100 hover:bg-slate-50/50">
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx} className="p-2 text-slate-600 font-sans">{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Tab 3: Extracted Figures & Charts */}
              {projectDetailTab === "figures" && (
                <div className="space-y-4 py-2">
                  {(() => {
                    const validImages = itemPaperObj.images || [];
                    if (validImages.length === 0) {
                      return (
                        <div className="text-center py-10 space-y-3 select-none">
                          <p className="text-3xl text-slate-350">🖼️</p>
                          <h4 className="text-xs font-bold text-slate-700">No figures or charts extracted yet</h4>
                          <p className="text-[10px] text-slate-400 max-w-[320px] mx-auto leading-relaxed">
                            To auto-extract research graphs or render rich SVG analytic vectors, feed raw text documents containing data indices to Gemini.
                          </p>
                        </div>
                      );
                    }
                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {validImages.map((img, iIdx) => {
                          const hasImgUrl = !!img.url;
                          const hasChart = !!(img.chartType && img.chartData && img.chartData.length > 0);
                          const label = img.caption || `Figure ${iIdx + 1}`;
                          
                          return (
                            <div key={img.id || iIdx} className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between space-y-3">
                              <div className="bg-slate-50/80 border border-slate-100 p-3 rounded-lg flex flex-col items-center justify-center min-h-[170px]">
                                {hasImgUrl ? (
                                  <img 
                                    src={img.url} 
                                    className="max-w-full max-h-[150px] object-contain rounded border border-slate-200 bg-white" 
                                    alt={label} 
                                    referrerPolicy="no-referrer"
                                  />
                                ) : hasChart ? (
                                  <div className="w-full relative">
                                    {renderCustomVectorChart(img)}
                                  </div>
                                ) : (
                                  <div className="w-full relative">
                                    {renderScientificSchematic(img)}
                                  </div>
                                )}
                              </div>

                              <div className="space-y-1">
                                <h5 className="text-[11px] font-bold text-slate-900 uppercase">
                                  {label}
                                </h5>
                                <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">
                                  {img.description || "No description provided."}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              )}

            </div>

          </div>

          {/* Action Footer */}
          <div className="border-t border-slate-100 pt-5 flex justify-end space-x-3 select-none">
            <button
              onClick={() => {
                setActiveProjectId(selectedProj.id);
                setPaper(selectedProj.paperData);
                setJournal(selectedProj.journal);
                setCurrentView("formatter");
              }}
              style={{ backgroundColor: accentColorHex }}
              className="px-5 py-2.5 hover:opacity-90 text-white text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center space-x-1.5 shadow-sm"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Format in Document Workspace</span>
            </button>
            
            <button
              onClick={() => exportPaperToDocx(itemPaperObj, selectedProj.journal)}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer border border-slate-250 flex items-center space-x-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Download Word (.docx)</span>
            </button>
          </div>

        </div>

      </div>
    );
  };

  return (
    <div id="app-root" className="min-h-screen bg-[#F3F4F6] text-slate-800 flex flex-col font-sans transition-colors duration-300">
      
      {/* 1. TOP HEADER & NAVIGATION BAR */}
      <header className="no-print h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 sticky top-0 z-40">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
              <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-slate-900 leading-none">
              DocFormat <span className="text-slate-400 font-normal">v4.2</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-bold tracking-wider mt-0.5 uppercase">Academic Formatter</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="hidden md:flex items-center space-x-1 border-l border-slate-200 pl-4 ml-4 mr-auto no-print">
          <button
            onClick={() => setCurrentView("formatter")}
            id="nav_workspace_btn"
            className={`px-3 py-1.5 text-[11px] font-bold rounded-lg transition-colors cursor-pointer flex items-center space-x-1.5 ${
              currentView === "formatter"
                ? "bg-slate-100 text-slate-900 border border-slate-200"
                : "text-slate-500 hover:text-slate-950"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Active Workstation</span>
          </button>
          
          <button
            onClick={() => setCurrentView("projects")}
            id="nav_projects_btn"
            className={`px-3 py-1.5 text-[11px] font-bold rounded-lg transition-colors cursor-pointer flex items-center space-x-1.5 ${
              currentView === "projects"
                ? "bg-slate-100 text-slate-900 border border-slate-200"
                : "text-slate-500 hover:text-slate-950"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Saved Projects & Assets</span>
            {projects.length > 0 && (
              <span className="bg-slate-900 text-white rounded-full text-[9px] w-4 h-4 flex items-center justify-center font-bold">
                {projects.length}
              </span>
            )}
          </button>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center space-x-3">
          <button
            onClick={loadDefaultPaper}
            id="btn_load_sample"
            className="px-3.5 py-2 text-xs text-slate-600 font-bold bg-white border border-slate-200 hover:border-slate-350 hover:bg-slate-50/60 rounded-lg transition-colors cursor-pointer flex items-center space-x-1.5"
            title="Reset to default paper template content"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Template</span>
          </button>

          <button
            onClick={handleExportDocx}
            id="btn_export_docx"
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center space-x-1.5"
            title="Download formatted paper as dynamic docx document"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export DOCX</span>
          </button>

          <button
            onClick={handleTriggerPrint}
            id="btn_print_pdf"
            className="px-4 py-2 bg-slate-950 hover:bg-slate-855 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center space-x-1.5"
            title="Fire browser print driver to produce perfect vector PDF output"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print PDF</span>
          </button>
        </div>
      </header>

      {/* 2. MAIN SPLIT EDITOR VIEW */}
      {currentView === "formatter" ? (
        <main className="flex-1 w-full flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-slate-200 print:block overflow-hidden bg-slate-50">
        
        {/* LEFT COLUMN: CONTROL DECK */}
        <section className="no-print lg:w-[440px] w-full bg-white p-6 flex flex-col justify-between shrink-0 overflow-y-auto print:hidden shadow-xs border-r border-slate-200">
          
          <div className="space-y-6">
            {/* A. Journal Preset Picker */}
            <div className="bg-slate-50/50 border border-slate-250 border-slate-205 rounded-xl p-5">
              <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider mb-2.5 block">
                Journal Presets
              </label>

              <div className="space-y-2">
                {(["JNS", "JBS", "JIS"] as const).map((id) => {
                  const config = JOURNAL_PRESETS[id];
                  const active = journal === id;
                  return (
                    <button
                      key={id}
                      id={`journal_picker_${id}`}
                      onClick={() => setJournal(id)}
                      className={`p-3.5 w-full text-left rounded-xl transition-all duration-200 cursor-pointer ${
                        active
                          ? "border-2 border-slate-900 bg-white shadow-xs"
                          : "border border-slate-200 bg-white hover:border-slate-350 hover:bg-slate-50/30"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2.5">
                          <div 
                            className="w-3.5 h-3.5 rounded-full shrink-0" 
                            style={{ backgroundColor: config.starColorHex }}
                          />
                          <span className={`text-xs tracking-tight ${active ? "font-bold text-slate-900" : "font-semibold text-slate-700"}`}>
                            {config.shortName} Formatter
                          </span>
                        </div>
                        {active && <Check className="w-4 h-4 text-slate-900 stroke-[3]" />}
                      </div>
                      <p className={`text-[10px] mt-1 uppercase tracking-wide leading-tight ${active ? "text-slate-500 font-medium" : "text-slate-400"}`}>
                        {config.id === "JNS" ? "Journal of Natural Sciences" : config.id === "JBS" ? "Journal of Biotechnological Sciences" : "The Journal of Islam and Science"}
                      </p>
                    </button>
                  );
                })}
              </div>
              
              <div className="mt-4 flex items-center justify-between text-[10px] bg-white border border-slate-200 px-3 py-2 rounded-lg text-slate-500 font-bold uppercase tracking-wider">
                <span>Active Spec:</span>
                <span style={{ color: accentColorHex }}>{journal} COMPLIANCE</span>
                {activePreset.issn && (
                  <>
                    <span className="text-slate-300">|</span>
                    <span>ISSN: {activePreset.issn}</span>
                  </>
                )}
              </div>
            </div>

            {/* B. Tab Selector for Editors */}
            <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden flex flex-col">
              <div className="flex border-b border-slate-200 bg-slate-50/50">
                <button
                  onClick={() => setActiveTab("edit")}
                  className={`flex-1 py-3 px-2 text-[10px] uppercase font-bold tracking-wider border-b-2 transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    activeTab === "edit"
                      ? "border-slate-900 text-slate-900 bg-white"
                      : "border-transparent text-slate-400 hover:text-slate-800"
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span>Format Text</span>
                </button>
                <button
                  onClick={() => setActiveTab("ai")}
                  className={`flex-1 py-3 px-2 text-[10px] uppercase font-bold tracking-wider border-b-2 transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    activeTab === "ai"
                      ? "border-slate-900 text-slate-900 bg-white"
                      : "border-transparent text-slate-400 hover:text-slate-800"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span>AI Auto-Format</span>
                </button>
                <button
                  onClick={() => setActiveTab("settings")}
                  className={`flex-1 py-3 px-2 text-[10px] uppercase font-bold tracking-wider border-b-2 transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    activeTab === "settings"
                      ? "border-slate-900 text-slate-900 bg-white"
                      : "border-transparent text-slate-400 hover:text-slate-800"
                  }`}
                >
                  <Settings className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span>Metrics</span>
                </button>
              </div>

              <div className="p-4 max-h-[520px] overflow-y-auto space-y-4">
              
              {/* TAB 1: INTERACTIVE FORM EDITOR */}
              {activeTab === "edit" && (
                <div className="space-y-4">
                  
                  {/* Collapsible Card 1: Details */}
                  <div className="border border-gray-100 rounded-xl overflow-hidden">
                    <button
                      className="w-full bg-slate-50 px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                      onClick={() => setExpandedSections({ ...expandedSections, details: !expandedSections.details })}
                    >
                      <span className="flex items-center space-x-1.5">
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        <span>Journal Information & Volume details</span>
                      </span>
                      {expandedSections.details ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {expandedSections.details && (
                      <div className="p-4 bg-white space-y-3 border-t border-gray-100">
                        <div>
                          <label className="text-[10px] font-bold text-gray-500 uppercase">Title of paper</label>
                          <textarea
                            value={paper.title}
                            onChange={(e) => updateTitle(e.target.value)}
                            className="w-full p-2 border border-gray-200 rounded-lg text-xs font-serif leading-normal focus:border-blue-400 focus:outline-none"
                            rows={2}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase">Paper Category</label>
                            <input
                              type="text"
                              value={paper.paperType}
                              onChange={(e) => updatePaperType(e.target.value)}
                              className="w-full p-2 border border-gray-200 rounded-lg text-xs focus:border-blue-400 focus:outline-none font-medium"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase">ISSN Code</label>
                            <input
                              type="text"
                              value={activePreset.issn || "N/A (None / Exempt)"}
                              disabled
                              className="w-full p-2 border border-gray-100 bg-gray-50 text-gray-400 rounded-lg text-xs"
                              title="Configured on the preset level"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-1.5">
                          <div>
                            <label className="text-[9px] font-bold text-gray-500 uppercase">Volume</label>
                            <input
                              type="text"
                              value={paper.volume || ""}
                              onChange={(e) => updateMetaField("volume", e.target.value)}
                              placeholder="13"
                              className="w-full p-1.5 border border-gray-200 rounded-lg text-xs text-center focus:border-blue-400 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-bold text-gray-500 uppercase">Issue</label>
                            <input
                              type="text"
                              value={paper.issue || ""}
                              onChange={(e) => updateMetaField("issue", e.target.value)}
                              placeholder="1"
                              className="w-full p-1.5 border border-gray-200 rounded-lg text-xs text-center focus:border-blue-400 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-bold text-gray-500 uppercase">Pages</label>
                            <input
                              type="text"
                              value={paper.pages || ""}
                              onChange={(e) => updateMetaField("pages", e.target.value)}
                              placeholder="1-10"
                              className="w-full p-1.5 border border-gray-200 rounded-lg text-xs text-center focus:border-blue-400 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-bold text-gray-500 uppercase">Year</label>
                            <input
                              type="text"
                              value={paper.year || ""}
                              onChange={(e) => updateMetaField("year", e.target.value)}
                              placeholder="2026"
                              className="w-full p-1.5 border border-gray-200 rounded-lg text-xs text-center focus:border-blue-400 focus:outline-none font-medium"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase">Published Date</label>
                            <input
                              type="text"
                              value={paper.publishedDate || ""}
                              onChange={(e) => updateMetaField("publishedDate", e.target.value)}
                              placeholder="5/22/2025"
                              className="w-full p-2 border border-gray-200 rounded-lg text-xs focus:border-blue-400 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase">DOI Reference</label>
                            <input
                              type="text"
                              value={paper.doi || ""}
                              onChange={(e) => updateMetaField("doi", e.target.value)}
                              placeholder="https://doi.org/..."
                              className="w-full p-2 border border-gray-200 rounded-lg text-xs focus:border-blue-400 focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Collapsible Card 2: Authors & Affiliations */}
                  <div className="border border-gray-100 rounded-xl overflow-hidden">
                    <button
                      className="w-full bg-slate-50 px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                      onClick={() => setExpandedSections({ ...expandedSections, authors: !expandedSections.authors })}
                    >
                      <span className="flex items-center space-x-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Authors, Email & Affiliations ({paper.authors.length})</span>
                      </span>
                      {expandedSections.authors ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {expandedSections.authors && (
                      <div className="p-4 bg-white space-y-4 border-t border-gray-100">
                        {/* Authors mapping */}
                        <div className="space-y-2.5">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-bold text-gray-500 uppercase">Author List</span>
                            <button
                              onClick={addAuthor}
                              className="text-[10px] text-blue-600 font-bold hover:underline flex items-center space-x-0.5 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Add Author</span>
                            </button>
                          </div>
                          
                          {paper.authors.map((author, index) => {
                            const associationInfo = paper.authorAssociation?.find(a => a.authorIndex === index);
                            const selectedAffs = associationInfo?.affiliationIndices || [];
                            
                            return (
                              <div key={index} className="p-2.5 bg-slate-50 rounded-lg space-y-2 border border-gray-100">
                                <div className="flex items-center space-x-1">
                                  <span className="text-xs font-semibold text-gray-400">{index + 1}.</span>
                                  <input
                                    type="text"
                                    value={author}
                                    onChange={(e) => editAuthorName(index, e.target.value)}
                                    className="flex-1 p-1 bg-white border border-gray-200 rounded text-xs text-slate-800"
                                  />
                                  <button
                                    onClick={() => removeAuthor(index)}
                                    disabled={paper.authors.length <= 1}
                                    className="p-1 text-gray-400 hover:text-red-500 disabled:opacity-30 cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                
                                {/* Assign Affiliations to this Author */}
                                <div className="space-y-1">
                                  <span className="text-[8px] font-bold text-gray-400 uppercase block pl-1">Link Affiliations</span>
                                  <div className="flex flex-wrap gap-1">
                                    {paper.affiliations.map((_, affIdx) => {
                                      const linked = selectedAffs.includes(affIdx);
                                      return (
                                        <button
                                          key={affIdx}
                                          onClick={() => editAuthorAffiliationLink(index, affIdx, !linked)}
                                          className={`px-1.5 py-0.5 rounded text-[9px] font-semibold transition-all cursor-pointer ${
                                            linked 
                                              ? "bg-slate-700 text-white" 
                                              : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-100"
                                          }`}
                                        >
                                          Affil {affIdx + 1}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Affiliations mapping */}
                        <div className="space-y-2.5 pt-2 border-t border-gray-100">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-bold text-gray-500 uppercase">Affiliations list</span>
                            <button
                              onClick={addAffiliation}
                              className="text-[10px] text-blue-600 font-bold hover:underline flex items-center space-x-0.5 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Add Affiliation</span>
                            </button>
                          </div>
                          
                          {paper.affiliations.map((aff, index) => (
                            <div key={index} className="flex items-start space-x-1.5">
                              <span className="text-[10px] font-extrabold text-blue-600 mt-1.5"><sup>{index + 1}</sup></span>
                              <textarea
                                value={aff}
                                onChange={(e) => editAffiliationText(index, e.target.value)}
                                className="flex-1 p-1 bg-white border border-gray-200 rounded text-xs text-slate-800"
                                rows={1}
                              />
                              <button
                                onClick={() => removeAffiliation(index)}
                                disabled={paper.affiliations.length <= 1}
                                className="p-1 text-gray-400 hover:text-red-500 disabled:opacity-30 mt-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Corresponding email info */}
                        <div className="pt-2 border-t border-gray-100">
                          <label className="text-[10px] font-bold text-gray-500 uppercase">Corresponding Author Email</label>
                          <input
                            type="email"
                            value={paper.correspondingEmail || ""}
                            onChange={(e) => updateMetaField("correspondingEmail", e.target.value)}
                            className="w-full p-2 border border-gray-200 rounded-lg text-xs"
                            placeholder="dr.syedrizwan@kiu.edu.pk"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Collapsible Card 3: Abstract & Keywords */}
                  <div className="border border-gray-100 rounded-xl overflow-hidden">
                    <button
                      className="w-full bg-slate-50 px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                      onClick={() => setExpandedSections({ ...expandedSections, abstract: !expandedSections.abstract })}
                    >
                      <span className="flex items-center space-x-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Abstract & Keywords</span>
                      </span>
                      {expandedSections.abstract ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {expandedSections.abstract && (
                      <div className="p-4 bg-white space-y-3 border-t border-gray-100">
                        <div>
                          <label className="text-[10px] font-bold text-gray-500 uppercase">Abstract Summary</label>
                          <textarea
                            value={paper.abstract}
                            onChange={(e) => updateMetaField("abstract", e.target.value)}
                            className="w-full p-2 border border-gray-200 rounded-lg text-xs focus:border-blue-400 focus:outline-none font-sans"
                            rows={5}
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-gray-500 uppercase">Keywords (Comma Separated)</label>
                          <input
                            type="text"
                            value={paper.keywords.join(", ")}
                            onChange={(e) => {
                              const list = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
                              setPaper({ ...paper, keywords: list });
                            }}
                            className="w-full p-2 border border-gray-200 rounded-lg text-xs focus:border-blue-400 focus:outline-none"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Collapsible Card 4: Body Sections */}
                  <div className="border border-gray-100 rounded-xl overflow-hidden">
                    <button
                      className="w-full bg-slate-50 px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                      onClick={() => setExpandedSections({ ...expandedSections, sections: !expandedSections.sections })}
                    >
                      <div className="flex items-center space-x-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Paper Body Content Sections ({paper.sections.length})</span>
                      </div>
                      {expandedSections.sections ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {expandedSections.sections && (
                      <div className="p-4 bg-white space-y-3.5 border-t border-gray-100">
                        {paper.sections.map((sec, idx) => (
                          <div key={idx} className="p-3 bg-slate-50 border border-gray-100 rounded-xl space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-extrabold text-[#111827]">SECTION {idx + 1}</span>
                              <button
                                onClick={() => removeSection(idx)}
                                className="text-gray-400 hover:text-red-500 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <input
                              type="text"
                              value={sec.heading}
                              onChange={(e) => editSectionHeading(idx, e.target.value)}
                              className="w-full p-1.5 bg-white border border-gray-200 rounded font-semibold text-xs placeholder-heading"
                              placeholder="e.g. Introduction"
                            />
                            <textarea
                              value={sec.body}
                              onChange={(e) => editSectionBody(idx, e.target.value)}
                              className="w-full p-1.5 bg-white border border-gray-200 rounded text-xs focus:outline-none"
                              rows={4}
                              placeholder="Section body text..."
                            />
                          </div>
                        ))}

                        <button
                          onClick={addSection}
                          className="w-full py-2 bg-slate-50 border border-dashed border-gray-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100/50 hover:text-slate-800 transition-all cursor-pointer flex items-center justify-center space-x-1"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Body Section</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Collapsible Card 5: References */}
                  <div className="border border-gray-100 rounded-xl overflow-hidden">
                    <button
                      className="w-full bg-slate-50 px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                      onClick={() => setExpandedSections({ ...expandedSections, references: !expandedSections.references })}
                    >
                      <span className="flex items-center space-x-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Citations / References ({paper.references.length})</span>
                      </span>
                      {expandedSections.references ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {expandedSections.references && (
                      <div className="p-4 bg-white space-y-2 border-t border-gray-100">
                        {paper.references.map((ref, idx) => (
                          <div key={idx} className="flex items-start space-x-1">
                            <span className="text-[10px] font-bold text-gray-400 mt-2">[{idx + 1}]</span>
                            <textarea
                              value={ref}
                              onChange={(e) => editReferenceText(idx, e.target.value)}
                              className="flex-1 p-1 bg-white border border-gray-200 rounded text-xs"
                              rows={1}
                            />
                            <button
                              onClick={() => removeReference(idx)}
                              className="p-1 text-gray-400 hover:text-red-500 cursor-pointer mt-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}

                        <button
                          onClick={addReference}
                          className="w-full py-2 bg-slate-50 border border-dashed border-gray-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100/50 hover:text-slate-800 transition-all cursor-pointer flex items-center justify-center space-x-1"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Reference Citation</span>
                        </button>
                      </div>
                    )}
                  </div>
                  
                  {/* Collapsible Card 6: Tables & Structured Data */}
                  <div className="border border-gray-100 rounded-xl overflow-hidden mt-3">
                    <button
                      className="w-full bg-slate-50 px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                      onClick={() => setExpandedSections({ ...expandedSections, tables: !expandedSections.tables })}
                    >
                      <span className="flex items-center space-x-1.5">
                        <FileSpreadsheet className="w-3.5 h-3.5 text-blue-600" />
                        <span>Tables & Structured Data ({(paper.tables || []).length})</span>
                      </span>
                      {expandedSections.tables ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {expandedSections.tables && (
                      <div className="p-4 bg-white space-y-4 border-t border-gray-100">
                        {(paper.tables || []).length === 0 ? (
                          <p className="text-[11px] text-gray-450 italic text-center py-2">No tables found or defined yet.</p>
                        ) : (
                          (paper.tables || []).map((tbl, tIdx) => (
                            <div key={tbl.id || tIdx} className="p-3 bg-slate-50/50 border border-gray-150 rounded-xl space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-extrabold text-blue-800 uppercase">TABLE {tIdx + 1}</span>
                                <button
                                  onClick={() => removeTable(tIdx)}
                                  className="text-gray-400 hover:text-red-500 cursor-pointer"
                                  title="Delete Table"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              {/* Title / Caption */}
                              <div className="space-y-1">
                                <label className="text-[9px] font-bold text-gray-500 uppercase tracking-wide">Caption / Title</label>
                                <input
                                  type="text"
                                  value={tbl.caption}
                                  onChange={(e) => editTableCaption(tIdx, e.target.value)}
                                  className="w-full p-1.5 bg-white border border-gray-200 rounded text-xs"
                                  placeholder="e.g. Table 1: Titration Yields"
                                />
                              </div>

                              {/* Section Placement */}
                              <div className="space-y-1">
                                <label className="text-[9px] font-bold text-gray-500 uppercase tracking-wide">Assigned Placement</label>
                                <select
                                  value={tbl.sectionIndex !== undefined ? tbl.sectionIndex.toString() : ""}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    editTableSectionIndex(tIdx, val === "" ? undefined : parseInt(val));
                                  }}
                                  className="w-full p-1.5 bg-white border border-gray-200 rounded text-xs cursor-pointer"
                                >
                                  <option value="">None (Append to end / Appendix)</option>
                                  {paper.sections.map((sec, sIdx) => (
                                    <option key={sIdx} value={sIdx}>
                                      Section {sIdx + 1}: {sec.heading.substring(0, 30)}...
                                    </option>
                                  ))}
                                </select>
                              </div>

                              {/* Table Cell Grid Editor */}
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wide">Data Matrix</span>
                                  <div className="flex space-x-1.5">
                                    <button
                                      onClick={() => addTableColumn(tIdx)}
                                      className="text-[9px] text-blue-600 font-bold hover:underline cursor-pointer"
                                    >
                                      + Col
                                    </button>
                                    <button
                                      onClick={() => addTableRow(tIdx)}
                                      className="text-[9px] text-blue-600 font-bold hover:underline cursor-pointer"
                                    >
                                      + Row
                                    </button>
                                  </div>
                                </div>

                                <div className="overflow-x-auto border border-gray-200 rounded bg-white">
                                  <table className="w-full text-[10px] divide-y divide-gray-100">
                                    <thead>
                                      <tr className="bg-slate-50 font-medium">
                                        {tbl.headers.map((hdr, hIdx) => (
                                          <th key={hIdx} className="p-1 min-w-[70px] relative group text-left">
                                            <input
                                              type="text"
                                              value={hdr}
                                              onChange={(e) => editTableHeader(tIdx, hIdx, e.target.value)}
                                              className="w-full p-0.5 bg-transparent border-none text-[10px] font-bold text-gray-700"
                                            />
                                            {tbl.headers.length > 1 && (
                                              <button
                                                onClick={() => removeTableColumn(tIdx, hIdx)}
                                                className="absolute -top-1 -right-1 hidden group-hover:block bg-red-150 text-red-700 rounded-full w-3.5 h-3.5 text-center text-[7px]"
                                                title="Delete Column"
                                              >
                                                x
                                              </button>
                                            )}
                                          </th>
                                        ))}
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                      {tbl.rows.map((row, rIdx) => (
                                        <tr key={rIdx} className="hover:bg-slate-50/50 group relative">
                                          {row.map((cell, cIdx) => (
                                            <td key={cIdx} className="p-1 text-left">
                                              <input
                                                type="text"
                                                value={cell}
                                                onChange={(e) => editTableCell(tIdx, rIdx, cIdx, e.target.value)}
                                                className="w-full p-0.5 bg-transparent border-none text-[10px]"
                                              />
                                            </td>
                                          ))}
                                          {tbl.rows.length > 1 && (
                                            <td className="w-0 p-0 relative">
                                              <button
                                                onClick={() => removeTableRow(tIdx, rIdx)}
                                                className="absolute right-1 top-1.5 hidden group-hover:block text-red-500 font-bold text-[8px]"
                                                title="Delete Row"
                                              >
                                                🚫
                                              </button>
                                            </td>
                                          )}
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          ))
                        )}

                        <button
                          onClick={addTable}
                          className="w-full py-2 bg-slate-50 border border-dashed border-gray-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100/50 hover:text-slate-800 transition-all cursor-pointer flex items-center justify-center space-x-1"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Create Blank Table</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Collapsible Card 7: Figures & Interactive Charts */}
                  <div className="border border-gray-100 rounded-xl overflow-hidden mt-3">
                    <button
                      className="w-full bg-slate-50 px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                      onClick={() => setExpandedSections({ ...expandedSections, figures: !expandedSections.figures })}
                    >
                      <span className="flex items-center space-x-1.5">
                        <Image className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Figures & Vector Charts ({(paper.images || []).length})</span>
                      </span>
                      {expandedSections.figures ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {expandedSections.figures && (
                      <div className="p-4 bg-white space-y-4 border-t border-gray-100">
                        {/* Notice info on model parsing placeholder limitations */}
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-[10.5px] text-amber-800 leading-normal font-medium">
                          <span className="font-extrabold uppercase block mb-0.5">📡 Typesetter Diagram Info:</span>
                          Academic parsing models extract document text and chart metrics but cannot extract original binary image figures from PDFs/Word files. Non-chart figures are rendered as beautiful schematic placeholders inside the pages. To replace them, you can upload the actual local image assets/drawings or paste links for each figure below!
                        </div>

                        {(paper.images || []).length === 0 ? (
                          <p className="text-[11px] text-gray-450 italic text-center py-2">No figures or charts found or defined yet.</p>
                        ) : (
                          (paper.images || []).map((img, fIdx) => (
                            <div key={img.id || fIdx} className="p-3 bg-slate-50/50 border border-gray-150 rounded-xl space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-extrabold text-emerald-800 uppercase">FIGURE {fIdx + 1}</span>
                                <button
                                  onClick={() => removeFigure(fIdx)}
                                  className="text-gray-400 hover:text-red-500 cursor-pointer"
                                  title="Delete Figure"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              {/* Title / Caption */}
                              <div className="space-y-1">
                                <label className="text-[9px] font-bold text-gray-500 uppercase tracking-wide">Caption / Label</label>
                                <input
                                  type="text"
                                  value={img.caption}
                                  onChange={(e) => editFigureCaption(fIdx, e.target.value)}
                                  className="w-full p-1.5 bg-white border border-gray-200 rounded text-xs"
                                  placeholder="e.g. Figure 1: Expression rate differences"
                                />
                              </div>

                              {/* Figure Asset / Image Upload or URL paste tool */}
                              <div className="space-y-1.5 bg-slate-100 p-2.5 rounded-lg border border-slate-200/65 shadow-xs">
                                <label className="text-[9px] font-extrabold text-slate-650 uppercase tracking-wide block">Figure Asset / Image Source</label>
                                {img.url ? (
                                  <div className="flex items-center justify-between bg-white px-2 py-1.5 rounded border border-gray-200 shadow-3xs mt-1">
                                    <div className="flex items-center space-x-1.5 min-w-0">
                                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 animate-pulse"></div>
                                      <span className="text-[9px] font-mono text-slate-500 truncate max-w-[150px]" title={img.url}>
                                        {img.url.startsWith("data:") ? "Uploaded Image Base64 Graphic" : img.url}
                                      </span>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const next = [...(paper.images || [])];
                                        next[fIdx] = { ...next[fIdx], url: "" };
                                        setPaper({ ...paper, images: next });
                                      }}
                                      className="text-red-500 hover:text-red-700 text-[10px] font-bold cursor-pointer pl-2 whitespace-nowrap"
                                    >
                                      Remove
                                    </button>
                                  </div>
                                ) : (
                                  <div className="flex flex-col space-y-1.5 mt-1">
                                    <div className="flex items-center space-x-1.5">
                                      <input
                                        type="file"
                                        accept="image/*"
                                        id={`figure_upload_${fIdx}`}
                                        onChange={(e) => {
                                          const file = e.target.files?.[0];
                                          if (file) {
                                            const reader = new FileReader();
                                            reader.onloadend = () => {
                                              const next = [...(paper.images || [])];
                                              next[fIdx] = { ...next[fIdx], url: reader.result as string };
                                              setPaper({ ...paper, images: next });
                                            };
                                            reader.readAsDataURL(file);
                                          }
                                        }}
                                        className="hidden"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => document.getElementById(`figure_upload_${fIdx}`)?.click()}
                                        className="flex-1 py-1 px-2 border border-slate-300 bg-white rounded hover:bg-slate-50 text-[9px] font-extrabold text-slate-700 shadow-3xs transition cursor-pointer"
                                      >
                                        Upload File
                                      </button>
                                      <span className="text-gray-400 text-[9px] font-bold uppercase select-none">or</span>
                                      <input
                                        type="text"
                                        placeholder="Paste image URL..."
                                        value={img.url || ""}
                                        onChange={(e) => {
                                          const next = [...(paper.images || [])];
                                          next[fIdx] = { ...next[fIdx], url: e.target.value };
                                          setPaper({ ...paper, images: next });
                                        }}
                                        className="flex-1 p-1 bg-white border border-gray-200 rounded text-[10px] focus:outline-none focus:ring-1 focus:ring-blue-400"
                                      />
                                    </div>
                                    <p className="text-[8px] text-gray-450 leading-none">Upload real photos, plots, screenshot drawings, PNG/JPG assets, etc.</p>
                                  </div>
                                )}
                              </div>

                              {/* Description / Detailed explanation */}
                              <div className="space-y-1">
                                <label className="text-[9px] font-bold text-gray-500 uppercase tracking-wide">Description / Legend</label>
                                <textarea
                                  value={img.description}
                                  onChange={(e) => editFigureDescription(fIdx, e.target.value)}
                                  className="w-full p-1.5 bg-white border border-gray-200 rounded text-xs"
                                  rows={2}
                                  placeholder="Detailed analysis or explanation shown below the figure..."
                                />
                              </div>

                              {/* Section Placement */}
                              <div className="space-y-1">
                                <label className="text-[9px] font-bold text-gray-500 uppercase tracking-wide">Assigned Placement</label>
                                <select
                                  value={img.sectionIndex !== undefined ? img.sectionIndex.toString() : ""}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    editFigureSectionIndex(fIdx, val === "" ? undefined : parseInt(val));
                                  }}
                                  className="w-full p-1.5 bg-white border border-gray-200 rounded text-xs cursor-pointer"
                                >
                                  <option value="-2">Above Keywords (Graphical Abstract)</option>
                                  <option value="">None (Append to end / Appendix)</option>
                                  {paper.sections.map((sec, sIdx) => (
                                    <option key={sIdx} value={sIdx}>
                                      Section {sIdx + 1}: {sec.heading.substring(0, 30)}...
                                    </option>
                                  ))}
                                </select>
                              </div>

                              {/* Interactive chart data configurator if no direct static url */}
                              {!img.url && (
                                <div className="space-y-2 border-t border-gray-150 pt-2 text-[11px]">
                                  <div className="flex items-center justify-between">
                                    <span className="font-semibold text-gray-700">Vector Chart Modality</span>
                                    <select
                                      value={img.chartType || "bar"}
                                      onChange={(e) => editFigureChartType(fIdx, e.target.value as any)}
                                      className="p-1 px-2 border rounded-md text-[10px] bg-white cursor-pointer"
                                    >
                                      <option value="bar">📊 Interactive Bar Chart</option>
                                      <option value="line">📈 Interactive Line Chart</option>
                                      <option value="pie">🍕 Interactive Pie Chart</option>
                                      <option value="">No Chart (Placeholder text/image only)</option>
                                    </select>
                                  </div>

                                  {img.chartType && (
                                    <div className="space-y-2 bg-white p-2 rounded border border-gray-100">
                                      <div className="flex justify-between items-center text-[9px] font-bold text-gray-400 uppercase">
                                        <span>Data Metric Label</span>
                                        <span>Numeric Value</span>
                                      </div>

                                      {(img.chartData || []).map((row, dIdx) => (
                                        <div key={dIdx} className="flex space-x-1.5 items-center">
                                          <input
                                            type="text"
                                            value={row.label}
                                            onChange={(e) => editFigureChartLabel(fIdx, dIdx, e.target.value)}
                                            className="flex-1 p-1 border rounded text-[10px]"
                                            placeholder="Label (e.g. Metric A)"
                                          />
                                          <input
                                            type="number"
                                            value={row.value}
                                            onChange={(e) => editFigureChartData(fIdx, dIdx, parseFloat(e.target.value) || 0)}
                                            className="w-16 p-1 border rounded text-[10px] text-right"
                                          />
                                          <button
                                            onClick={() => removeFigureChartRow(fIdx, dIdx)}
                                            className="text-gray-400 hover:text-red-500 text-[10px] px-1 font-bold cursor-pointer"
                                          >
                                            ✕
                                          </button>
                                        </div>
                                      ))}

                                      <button
                                        onClick={() => addFigureChartRow(fIdx)}
                                        className="text-[9px] text-[#2563EB] font-bold hover:underline block pt-1 cursor-pointer"
                                      >
                                        + Add Chart Data Row
                                      </button>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          ))
                        )}

                        <div className="space-y-2 pt-2 border-t border-gray-100">
                          <button
                            onClick={addFigure}
                            className="w-full py-2 bg-slate-50 border border-dashed border-gray-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100/50 hover:text-slate-800 transition-all cursor-pointer flex items-center justify-center space-x-1"
                          >
                            <Plus className="w-4 h-4" />
                            <span>Create Blank Chart Figure</span>
                          </button>
                          <button
                            onClick={addBlankImageFigure}
                            className="w-full py-2 bg-slate-50 border border-dashed border-gray-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100/50 hover:text-slate-800 transition-all cursor-pointer flex items-center justify-center space-x-1"
                          >
                            <Plus className="w-4 h-4" />
                            <span>Insert Image / Schematic Figure</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              )}

              {/* TAB 2: AI DRAFT AUTO-PARSER */}
              {activeTab === "ai" && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-xl border border-indigo-100">
                    <p className="text-xs text-indigo-950 font-medium leading-relaxed">
                      💡 Paste any raw, unformatted paper draft text, unstructured text notes, or brief lists. The server-side Gemini AI model will automatically segment, structure, index your affiliations, and format it into a pristine academic draft ready for publishing in seconds!
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-[10px] font-bold text-slate-700 uppercase block pl-0.5">Raw Text Area</label>
                      <button
                        onClick={loadRawDraftExample}
                        className="text-[10px] text-indigo-700 font-bold hover:underline cursor-pointer"
                      >
                        Load Example Draft
                      </button>
                    </div>

                    <textarea
                      value={rawPastedText}
                      onChange={(e) => setRawPastedText(e.target.value)}
                      placeholder="Paste your draft text or raw lists here..."
                      className="w-full p-3 border border-gray-200 rounded-xl text-xs font-mono focus:border-indigo-400 focus:ring focus:ring-indigo-100 transition focus:outline-none"
                      rows={10}
                    />
                  </div>

                  {/* File Upload zone with Drag and Drop */}
                  <div className="space-y-1.5 no-print">
                    <label className="text-[10px] font-bold text-slate-700 uppercase block pl-0.5">
                      Upload Draft Article / Document File
                    </label>
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`border-2 border-dashed rounded-xl p-5 text-center transition-all duration-200 cursor-pointer ${
                        isDragging 
                          ? "border-indigo-500 bg-indigo-50/50" 
                          : uploadedFile 
                            ? "border-emerald-500 bg-emerald-50/20" 
                            : "border-slate-200 bg-slate-50/50 hover:bg-slate-50"
                      }`}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.csv,.json,.docx,.doc"
                      />
                      
                      {uploadedFile ? (
                        <div className="space-y-2 flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-lg select-none">
                            ✓
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800 truncate max-w-[280px]">
                              {uploadedFile.name}
                            </p>
                            <p className="text-[9px] text-slate-400 font-mono mt-0.5">
                              {(uploadedFile.size / 1024).toFixed(1)} KB ({uploadedFile.type || "unknown"})
                            </p>
                          </div>
                          
                          {uploadedFile.type.startsWith("image/") && (
                            <img 
                              src={`data:${uploadedFile.type};base64,${uploadedFile.base64}`} 
                              className="max-h-[85px] object-contain rounded border border-slate-200 mt-1 shadow-xs bg-white" 
                              alt="thumbnail"
                            />
                          )}

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setUploadedFile(null);
                            }}
                            className="px-2.5 py-1 text-[10px] font-bold text-red-650 bg-red-50 hover:bg-red-100 rounded-md transition-all border border-red-200 cursor-pointer"
                          >
                            Remove File
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2 flex flex-col items-center py-2">
                          <UploadCloud className={`w-8 h-8 ${isDragging ? "text-indigo-500 animate-bounce" : "text-slate-400"}`} />
                          <div>
                            <p className="text-xs font-bold text-slate-700">
                              Drag and Drop file here, or <span className="text-indigo-700 font-extrabold hover:underline">Browse</span>
                            </p>
                            <p className="text-[10px] text-slate-400 font-medium mt-1">
                              Supports PDF, Image, Word Doc, TXT, CSV (Max 15MB)
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {parsingError && (
                    <div className="space-y-2">
                      <div className="bg-red-50 text-red-700 p-3 rounded-lg text-xs leading-relaxed flex flex-col space-y-2 border border-red-100">
                        <div className="flex items-start space-x-1.5">
                          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                          <span className="font-medium select-text">{parsingError}</span>
                        </div>
                        {(parsingError.toLowerCase().includes("demand") || parsingError.toLowerCase().includes("503") || parsingError.toLowerCase().includes("quota")) && (
                          <div className="flex flex-wrap gap-2 pt-1 sm:pl-5">
                            <button
                              type="button"
                              onClick={() => {
                                document.getElementById("custom_apikey_input")?.scrollIntoView({ behavior: "smooth" });
                                setTimeout(() => {
                                  document.getElementById("custom_apikey_input")?.focus();
                                }, 500);
                              }}
                              className="bg-white text-indigo-700 hover:bg-slate-50 px-2.5 py-1 rounded-md text-[10px] font-extrabold border border-indigo-200 shadow-3xs transition-all cursor-pointer"
                            >
                              🔑 Paste Private Key (Bypass Quotas)
                            </button>
                            <button
                              type="button"
                              onClick={handleAITypeset}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1 rounded-md text-[10px] font-extrabold shadow-3xs transition-all cursor-pointer"
                            >
                              🔄 Fast Retry
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleAITypeset}
                    disabled={isParsing}
                    className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-800 hover:from-indigo-700 hover:to-indigo-950 text-white font-semibold text-xs rounded-xl shadow-lg hover:shadow-indigo-100 transition-all cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isParsing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-white" />
                        <span>{parsingStep}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 animate-pulse text-yellow-300" />
                        <span>✨ Auto-Format Draft with AI</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* TAB 3: FORMATTING METRICS AND PREPARATION */}
              {activeTab === "settings" && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Display Tuning</h4>

                  {/* Layout Column */}
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1.5">Column Layout Choice</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setLayoutColumns("single")}
                        className={`py-1.5 px-3 rounded-lg text-xs font-semibold cursor-pointer text-center border ${
                          layoutColumns === "single" 
                            ? "bg-slate-800 text-white border-slate-900" 
                            : "bg-white text-slate-700 border-gray-200 hover:bg-slate-50"
                        }`}
                      >
                        Single Column
                      </button>
                      <button
                        onClick={() => setLayoutColumns("double")}
                        className={`py-1.5 px-3 rounded-lg text-xs font-semibold cursor-pointer text-center border ${
                          layoutColumns === "double" 
                            ? "bg-slate-800 text-white border-slate-900" 
                            : "bg-white text-slate-700 border-gray-200 hover:bg-slate-50"
                        }`}
                      >
                        Double Column (Standard)
                      </button>
                    </div>
                  </div>

                  {/* Base size */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Text Base Size</label>
                      <span className="text-[10px] font-mono text-gray-500 font-bold">{baseFontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min={11}
                      max={18}
                      value={baseFontSize}
                      onChange={(e) => setBaseFontSize(Number(e.target.value))}
                      className="w-full accent-blue-600 cursor-pointer"
                    />
                  </div>

                  {/* Paragraph spacing */}
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Vertical Density spacing</label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["compact", "normal", "relaxed"] as const).map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setSpacingScale(mode)}
                          className={`py-1 text-center text-xs font-medium rounded-lg cursor-pointer border capitalize ${
                            spacingScale === mode 
                              ? "bg-blue-50 text-blue-700 border-blue-400" 
                              : "bg-white text-gray-600 border-gray-200 hover:bg-slate-50"
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Advanced Settings: Custom Gemini Key */}
                  <div className="border-t border-slate-200/60 pt-4 mt-2 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-gray-500 uppercase block">Custom API Key (Gemini or OpenRouter)</label>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-100 font-sans">
                        Bypasses Quotas
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        type="password"
                        value={customGeminiKey}
                        onChange={(e) => handleKeyChange(e.target.value)}
                        placeholder="Paste Gemini (AIzaSy...) or OpenRouter (sk-or-...) Key"
                        id="custom_apikey_input"
                        className="w-full text-xs font-mono p-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900 placeholder-slate-400"
                      />
                      {customGeminiKey && (
                        <button
                          onClick={() => handleKeyChange("")}
                          id="clear_apikey_button"
                          className="absolute right-2 top-2 text-[10px] text-slate-400 hover:text-slate-600 cursor-pointer font-bold select-none p-1"
                          title="Clear key"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                    <p className="text-[9px] text-slate-405 text-slate-500 leading-relaxed">
                      Now supports Google Gemini keys or OpenRouter API keys (beginning with <code>sk-or-</code>) for seamless, unlimited local parsing.
                    </p>
                  </div>

                  {/* Advanced Settings: Custom Model Selection */}
                  {customGeminiKey && (
                    <div className="pt-2.5 mt-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-gray-500 uppercase block">Selected AI Model / Provider</label>
                        <span className="text-[9px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-100 font-sans">
                          {customGeminiKey.trim().startsWith("sk-or-") ? "OpenRouter Active" : "Gemini Active"}
                        </span>
                      </div>
                      <div className="relative">
                        <input
                          type="text"
                          value={customModel}
                          onChange={(e) => handleModelChange(e.target.value)}
                          placeholder={customGeminiKey.trim().startsWith("sk-or-") ? "google/gemini-2.5-flash:free" : "gemini-3.5-flash"}
                          id="custom_model_input"
                          className="w-full text-xs font-mono p-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900 placeholder-slate-400 font-semibold"
                        />
                      </div>
                      
                      {/* FAST MODELS PILLS */}
                      <div className="space-y-1.5">
                        <span className="text-[9px] font-bold uppercase tracking-wide text-slate-400 block">⚡ Choose an Ultra-Fast Model:</span>
                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {customGeminiKey.trim().startsWith("sk-or-") ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleModelChange("google/gemini-2.5-flash:free")}
                                className={`text-[9px] px-2 py-1 rounded-md font-medium border transition-all cursor-pointer ${
                                  customModel === "google/gemini-2.5-flash:free"
                                    ? "bg-slate-900 text-white border-transparent"
                                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                                }`}
                              >
                                google/gemini-2.5-flash:free (Recommended)
                              </button>
                              <button
                                type="button"
                                onClick={() => handleModelChange("meta-llama/llama-3.3-70b-instruct:free")}
                                className={`text-[9px] px-2 py-1 rounded-md font-medium border transition-all cursor-pointer ${
                                  customModel === "meta-llama/llama-3.3-70b-instruct:free"
                                    ? "bg-slate-900 text-white border-transparent"
                                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                                }`}
                              >
                                llama-3.3-70b:free
                              </button>
                              <button
                                type="button"
                                onClick={() => handleModelChange("deepseek/deepseek-chat")}
                                className={`text-[9px] px-2 py-1 rounded-md font-medium border transition-all cursor-pointer ${
                                  customModel === "deepseek/deepseek-chat"
                                    ? "bg-slate-900 text-white border-transparent"
                                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                                }`}
                              >
                                deepseek-chat
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => handleModelChange("gemini-3.5-flash")}
                                className={`text-[9px] px-2 py-1 rounded-md font-medium border transition-all cursor-pointer ${
                                  customModel === "gemini-3.5-flash"
                                    ? "bg-slate-900 text-white border-transparent"
                                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                                }`}
                              >
                                gemini-3.5-flash (Fast)
                              </button>
                              <button
                                type="button"
                                onClick={() => handleModelChange("gemini-2.5-flash")}
                                className={`text-[9px] px-2 py-1 rounded-md font-medium border transition-all cursor-pointer ${
                                  customModel === "gemini-2.5-flash"
                                    ? "bg-slate-900 text-white border-transparent"
                                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                                }`}
                              >
                                gemini-2.5-flash (Ultra-Fast)
                              </button>
                            </>
                          )}
                        </div>
                        <p className="text-[9px] text-slate-500 leading-relaxed pt-0.5">
                          {customGeminiKey.trim().startsWith("sk-or-") 
                            ? "OpenRouter free models like openai/gpt-oss-120b are highly congested and slow. Utilizing gemini-2.5-flash:free completes typeset generation in 2-3 seconds with magnificent formatting quality." 
                            : "Gemini 3.5 Flash and Gemini 2.5 Flash are natively engineered for multi-modal parsing and run at blistering speeds."}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Info helper */}
                  <div className="bg-slate-50 border border-gray-100 p-3.5 rounded-xl text-xs space-y-1 text-gray-600 leading-relaxed">
                    <p className="font-semibold text-slate-800 flex items-center space-x-1 text-[11px]">
                      <Info className="w-3.5 h-3.5 text-blue-500" />
                      <span>Ready for PDF Print</span>
                    </p>
                    <p>
                      The page layout is fully optimized for standard letter sized printing. Triggering print or exporting will center everything in clean vectors.
                    </p>
                  </div>
                </div>
              )}

            </div>
          </div>
          </div>

        </section>

        {/* RIGHT COLUMN: PRECISE PAGE RENDERING AREA */}
        <section className="flex-1 bg-slate-100 p-6 sm:p-10 flex flex-col items-center justify-start overflow-y-auto shadow-inner h-full print:bg-white print:p-0 print:shadow-none print:overflow-visible">
          
          {/* Header toolbar for preview */}
          <div className="no-print bg-white border border-slate-200 text-slate-800 w-full max-w-[21cm] px-6 py-3.5 flex justify-between items-center rounded-t-xl text-xs font-semibold shadow-xs select-none gap-2 flex-wrap">
            <div className="flex items-center space-x-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-900"></span>
              </span>
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Live Journal Print Layout</span>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Active Style Indicator */}
              <span className="text-[10px] font-mono text-slate-500 font-bold tracking-widest uppercase hidden md:inline">
                Active Style: {journal} Mode
              </span>

              {/* Inline Edit Toggle Button */}
              <button
                id="toggle_formatted_edit"
                onClick={() => setIsEditingFormatted(!isEditingFormatted)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-bold uppercase transition-all duration-200 select-none cursor-pointer ${
                  isEditingFormatted 
                    ? "bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-750 shadow-xs" 
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
                title={isEditingFormatted ? "Save edited layout text to project" : "Edit journal title, abstract, and text in-place"}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditingFormatted ? "Lock & Save" : "Edit Text"}</span>
              </button>

              {/* PDF Download Button */}
              <button
                id="download_pdf_btn_toolbar"
                onClick={() => setShowPdfDownloadModal(true)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white transition-all text-[10px] font-bold uppercase shadow-xs select-none cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>

          {/* REAL PRINT CONTAINER RENDER - Houses physically separated visual pages */}
          {(() => {
            const isEditing = isEditingFormatted && !isDownloadingPdf;
            // Calculate a mathematically perfect, font-size and spacing-scale aware content capacity of A4 pages
            const lineHValue = spacingScale === "compact" ? 1.3 : spacingScale === "relaxed" ? 1.8 : 1.5;
            const singleColumnWidth = 642; // px printable text area width within A4
            const colWidth = layoutColumns === "double" ? 305 : singleColumnWidth;
            const charWFactor = 0.52; // Lora serif font character width factor of font size
            
            const charsPerLine = Math.floor(colWidth / (baseFontSize * charWFactor));
            const totalCharsPerFullLine = layoutColumns === "double" ? charsPerLine * 2 : charsPerLine;
            
            // Printable height within normal margins of A4 pages is ~975px
            const numLinesPerPage = Math.floor(975 / (baseFontSize * lineHValue));
            const calculatedPageCapacity = numLinesPerPage * totalCharsPerFullLine;

            // These block dimensions represent equivalent character footprints inside a column.
            // Since double-column mode page capacity sums both columns, column-bounded figures
            // (tables/images/headings) should be scaled by charsPerLine rather than totalCharsPerFullLine.
            const headingBlockLength = Math.round(2.5 * charsPerLine);
            const tableBlockLength = Math.round(14 * charsPerLine);
            const imageBlockLength = Math.round(18 * charsPerLine);
            const refHeaderBlockLength = Math.round(3 * charsPerLine);

            const contentPages: any[][] = [];
            let currentPage: any[] = [];
            let currentLength = 0;

            const flowBlocks: any[] = [];
            paper.sections.forEach((sec, idx) => {
              if (isEditing) {
                flowBlocks.push({
                  type: "section",
                  section: sec,
                  originalIndex: idx,
                  length: (sec.heading || "").length + (sec.body || "").length
                });
              } else {
                flowBlocks.push({
                  type: "section-heading",
                  heading: sec.heading,
                  originalIndex: idx,
                  length: headingBlockLength
                });

                const bodyText = sec.body || "";
                const lines = bodyText.split(/\n/);
                let tempParagraph = "";

                const addParagraphBlocks = (text: string, originalIndex: number) => {
                  if (!text.trim()) return;
                  
                  // Match sentences ending in . ! ? with trailing spaces
                  const sentences = text.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g) || [text];
                  const chunks: { body: string; isContinuation: boolean }[] = [];
                  let currentChunk = "";
                  
                  sentences.forEach((sentence) => {
                    if (currentChunk.length + sentence.length > 800 && currentChunk.trim().length > 0) {
                      chunks.push({ body: currentChunk, isContinuation: chunks.length > 0 });
                      currentChunk = sentence;
                    } else {
                      currentChunk += sentence;
                    }
                  });
                  if (currentChunk.trim().length > 0) {
                    chunks.push({ body: currentChunk, isContinuation: chunks.length > 0 });
                  }
                  
                  // Ensure correct continuation property:
                  // The very first chunk of this paragraph is NOT a continuation (should be indented).
                  // All subsequent chunks (due to splitting) ARE continuations of this paragraph (should not be indented).
                  chunks.forEach((chunk, cIdx) => {
                    chunk.isContinuation = cIdx > 0;
                  });
                  
                  chunks.forEach((chunk) => {
                    flowBlocks.push({
                      type: "section-paragraph",
                      body: chunk.body,
                      isContinuation: chunk.isContinuation,
                      originalIndex: originalIndex,
                      length: chunk.body.length
                    });
                  });
                };

                const pushTemp = () => {
                  if (tempParagraph.trim()) {
                    addParagraphBlocks(tempParagraph, idx);
                  }
                  tempParagraph = "";
                };

                lines.forEach((line) => {
                  const trimmed = line.trim();
                  if (!trimmed) {
                    pushTemp();
                  } else if (line.match(/^(#{1,6})\s+/) || line.match(/^\s*[-*+•]\s+/) || line.match(/^\s*(\d+)[\.)]\s+/)) {
                    pushTemp();
                    flowBlocks.push({
                      type: "section-paragraph",
                      body: line,
                      isContinuation: false,
                      originalIndex: idx,
                      length: Math.max(trimmed.length, charsPerLine)
                    });
                  } else {
                    if (tempParagraph) {
                      tempParagraph += "\n" + line;
                    } else {
                      tempParagraph = line;
                    }

                    if (tempParagraph.length > 800) {
                      pushTemp();
                    }
                  }
                });
                pushTemp();

                const sectionTables = paper.tables?.filter(t => t.sectionIndex !== undefined && t.sectionIndex !== null && Number(t.sectionIndex) === idx) || [];
                const sectionImages = paper.images?.filter(img => img.sectionIndex !== undefined && img.sectionIndex !== null && Number(img.sectionIndex) === idx) || [];

                sectionTables.forEach((tbl, tIdx) => {
                  flowBlocks.push({
                    type: "section-table",
                    table: tbl,
                    tableIndex: tIdx,
                    originalIndex: idx,
                    length: tableBlockLength
                  });
                });

                sectionImages.forEach((img, iIdx) => {
                  flowBlocks.push({
                    type: "section-image",
                    image: img,
                    imageIndex: iIdx,
                    originalIndex: idx,
                    length: imageBlockLength
                  });
                });
              }
            });

            if (paper.references && paper.references.length > 0) {
              // Separate References title and individual citation items to avoid early page break gaps
              flowBlocks.push({
                type: "references-header",
                length: refHeaderBlockLength
              });
              paper.references.forEach((ref, idx) => {
                flowBlocks.push({
                  type: "reference-item",
                  refText: ref,
                  refIndex: idx,
                  length: Math.max(ref.length + 35, charsPerLine)
                });
              });
            }

            const isUnassigned = (sIdx: any) => sIdx === undefined || sIdx === null || isNaN(Number(sIdx)) || Number(sIdx) < 0 || Number(sIdx) >= paper.sections.length;
            const unassignedTables = paper.tables?.filter(t => isUnassigned(t.sectionIndex)) || [];
            const unassignedImages = paper.images?.filter(img => {
              const sIdx = img.sectionIndex;
              const isGraphical = Number(sIdx) === -2 || 
                (
                  (sIdx === undefined || sIdx === null || sIdx === "") &&
                  (
                    img.caption?.toLowerCase().includes("abstract") || 
                    img.caption?.toLowerCase().includes("graphical") ||
                    img.description?.toLowerCase().includes("graphical abstract")
                  )
                );
              return isUnassigned(sIdx) && !isGraphical;
            }) || [];

            const hasSupplementary = unassignedTables.length > 0 || unassignedImages.length > 0;
            if (hasSupplementary) {
              // Separate Supplementary Materials heading and attachments for smooth multi-page wrapping
              flowBlocks.push({
                type: "supplementary-header",
                length: refHeaderBlockLength
              });
              unassignedTables.forEach((tbl, tIdx) => {
                flowBlocks.push({
                  type: "supplementary-table",
                  table: tbl,
                  tableIndex: tIdx,
                  length: tableBlockLength
                });
              });
              unassignedImages.forEach((img, iIdx) => {
                flowBlocks.push({
                  type: "supplementary-image",
                  image: img,
                  imageIndex: iIdx,
                  length: imageBlockLength
                });
              });
            }

            // Set precise mathematically computed A4 page capacity character limit with a small printing boundary safety margin
            const pageCharLimit = Math.max(1800, Math.round(calculatedPageCapacity * 0.98));

            flowBlocks.forEach((block, index) => {
              let forcePageBreak = false;

              const isHeaderType = block.type === "section-heading" || 
                                   block.type === "references-header" || 
                                   block.type === "supplementary-header";

              if (isHeaderType && currentPage.length > 0) {
                const nextBlock = flowBlocks[index + 1];
                if (nextBlock) {
                  const requiredSpaceForContent = Math.min(nextBlock.length, 250);
                  if (currentLength + block.length + requiredSpaceForContent > pageCharLimit) {
                    forcePageBreak = true;
                  }
                } else {
                  forcePageBreak = true;
                }
              }

              // Pages flow and only break when the text exceeds pageCharLimit characters or forced via orphan heading check
              if (currentPage.length > 0 && (forcePageBreak || currentLength + block.length > pageCharLimit)) {
                contentPages.push(currentPage);
                currentPage = [];
                currentLength = 0;
              }
              currentPage.push(block);
              currentLength += block.length;
            });
            if (currentPage.length > 0) {
              contentPages.push(currentPage);
            }

            const totalPagesCount = 1 + contentPages.length;

            return (
              <div 
                id="node-paper-container"
                className={`w-full max-w-[21cm] flex flex-col select-text ${
                  isDownloadingPdf ? "space-y-0 shadow-none border-none pdf-download-active" : "space-y-6 print:space-y-0 print:gap-0"
                }`}
              >
                
                {/* PAGE 1: MAIN JOURNAL COVER PAGE (Front Matter) */}
                <div 
                  className={`separated-page bg-white w-full max-w-[21cm] min-h-[29.7cm] overflow-hidden relative flex flex-col justify-between ${
                    isDownloadingPdf 
                      ? "shadow-none border-none rounded-none m-0 p-[2cm]" 
                      : "shadow-2xl border border-slate-150 rounded-b-xl mb-2 p-[1.5cm] sm:p-[2cm] print:mb-0 print:border-none print:shadow-none print:rounded-none print:p-[2cm]"
                  }`}
                  style={{ 
                    fontSize: `${baseFontSize}px`,
                    lineHeight: spacingScale === "compact" ? "1.3" : spacingScale === "relaxed" ? "1.8" : "1.5"
                  }}
                >
                  <div className="flex-1 flex flex-col justify-start">
                    {/* Header Area representing Top Right reviews metainfo */}
                    <div className="flex justify-between items-end mb-3 border-transparent" style={{ fontSize: "0.8em" }}>
                      <div></div> {/* Left balance */}
                      
                      {/* Review metadata block */}
                      <div className="text-right text-gray-800 font-sans tracking-wide leading-tight select-none">
                        <div 
                          key={isEditing ? "edit-paper-type" : "view-paper-type"}
                          contentEditable={isEditing}
                          suppressContentEditableWarning
                          onBlur={(e) => {
                            setPaper(prev => ({ ...prev, paperType: e.currentTarget.textContent || "" }));
                          }}
                          className={`font-extrabold uppercase text-[10px] tracking-widest text-[#111827] select-all outline-none ${
                            isEditing 
                              ? "ring-2 ring-blue-500 ring-dashed cursor-text bg-blue-50/10 px-1 rounded-md" 
                              : ""
                          }`}
                        >
                          {paper.paperType || "REVIEW PAPER"}
                        </div>
                        <div className="text-[9px] font-medium text-gray-500 mt-0.5">
                          {paper.authors[0] || "Author"} et al. Volume [{paper.volume || "13"}]; Issue [{paper.issue || "1"}] :{paper.pages || "1-10"} ({paper.year || "2026"})
                        </div>
                      </div>
                    </div>

                    {/* DARSGAH-E-AHLEBAIT MAIN HEADER LAYOUT */}
                    <div className="flex items-center justify-between pb-4 select-none animate-fade-in">
                       {/* Star Logo Section */}
                      <div className="flex flex-col items-center text-center justify-center">
                        <svg
                          viewBox="0 0 24 24"
                          className="w-14 h-14 sm:w-16 sm:h-16 transition-all duration-300 drop-shadow-xs hover:scale-105"
                          style={{ fill: "none", stroke: accentColorHex, strokeWidth: "1.2" }}
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                        
                        <div 
                          className="mt-1.5 text-[8.5px] sm:text-[9.5px] tracking-widest font-sans font-black leading-none text-center uppercase"
                          style={{ color: accentColorHex }}
                        >
                          DARSGAH-E-AHLEBAIT
                        </div>
                      </div>

                      {/* Title descriptions block on the right */}
                      <div className="flex flex-col items-start text-left pl-4">
                        <h2 className="font-serif text-base sm:text-[24px] tracking-tight leading-none lowercase select-none font-bold mb-2" style={{ color: accentColorHex }}>
                          darsgah-e-ahlebait
                        </h2>
                        <div className="font-sans text-[9px] sm:text-[14.5px] text-slate-600 font-bold tracking-tight leading-tight">
                          <p>Center for Advanced Islamic &</p>
                          <p>Modern Scientific Research</p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom horizontal solid line */}
                    <div 
                      className="border-t-[2px] transition-all duration-300"
                      style={{ borderColor: accentColorHex }}
                    ></div>

                    {/* Accent journal metadata text line below line */}
                    <div className="font-sans font-black text-[11px] sm:text-[12px] mt-2.5 mb-4 tracking-normal text-black flex items-center justify-start space-x-1 leading-none uppercase select-none">
                      <span>
                        {journal === "JNS" ? "JOURNAL OF NATURAL SCIENCES (JNS)" : journal === "JBS" ? "JOURNAL OF BIOTECHNOLOGICAL SCIENCES (JBS)" : "THE JOURNAL OF ISLAM AND SCIENCE (JIS)"}
                        {activePreset.issn ? " ISSN: " : ""}
                      </span>
                      {activePreset.issn && (
                        <span className="underline decoration-[1px] underline-offset-1 select-all pl-1">
                          {activePreset.issn}
                        </span>
                      )}
                    </div>

                    {/* LARGE PAPER TITLE */}
                    <h1 
                      key={isEditing ? "edit-paper-title" : "view-paper-title"}
                      contentEditable={isEditing}
                      suppressContentEditableWarning
                      onBlur={(e) => {
                        setPaper(prev => ({ ...prev, title: e.currentTarget.textContent || "" }));
                      }}
                      className={`font-serif-logo text-[1.45em] sm:text-[1.65em] font-extrabold text-gray-900 tracking-tight text-left leading-tight mt-4 uppercase select-all transition-all duration-200 ${
                        isEditing 
                          ? "ring-2 ring-blue-500 ring-dashed cursor-text bg-blue-50/10 p-1.5 rounded-md" 
                          : ""
                      }`}
                    >
                      {paper.title}
                    </h1>

                    {/* METADATA BOX (Left bordered highlight segment) */}
                    <div className={`mt-4 p-4 ${lightBgClass} rounded-r-lg space-y-3 relative overflow-hidden transition-all duration-300 select-all`}>
                      
                      {/* Active Edit Form for Authors and Affiliations to ignore nested DOM corruption */}
                      {isEditing ? (
                        <div className="space-y-2.5 p-1 bg-white/40 rounded-lg">
                          <div>
                            <label className="text-[9px] font-bold text-blue-600 uppercase block mb-1">Authors (Comma-separated)</label>
                            <input 
                              type="text"
                              value={paper.authors.join(", ")}
                              onChange={(e) => {
                                const list = e.target.value.split(",").map(a => a.trim());
                                setPaper(prev => ({ ...prev, authors: list, titleAuthors: list }));
                              }}
                              className="w-full text-xs font-serif p-1.5 bg-white border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-bold text-blue-600 uppercase block mb-1">Institutional Affiliations (One per line)</label>
                            <textarea
                              value={paper.affiliations.join("\n")}
                              onChange={(e) => {
                                const list = e.target.value.split("\n").map(a => a.trim());
                                setPaper(prev => ({ ...prev, affiliations: list }));
                              }}
                              rows={Math.max(2, paper.affiliations.length)}
                              className="w-full text-xs p-1.5 bg-white border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-400 font-sans"
                            />
                          </div>
                        </div>
                      ) : (
                        <>
                          {/* Authors list parsed with dynamic superscript indexes */}
                          <div className="text-[1.05em] flex flex-wrap items-center">
                            {renderAuthorListString()}
                          </div>

                          {/* Institutional Affiliation stack */}
                          <div className="space-y-1 font-sans text-[0.8em] font-medium text-gray-600 leading-normal border-t border-gray-100/40 pt-1.5">
                            {paper.affiliations.map((aff, index) => (
                              <p key={index} className="flex items-start">
                                <span className="text-gray-400 font-bold pr-1 text-[9px] select-none"><sup>{index + 1}</sup></span>
                                <span>{aff}</span>
                              </p>
                            ))}
                          </div>
                        </>
                      )}

                      {/* Contact detail details */}
                      <div className="font-sans text-[0.8em] text-gray-700 font-medium space-y-1 leading-tight flex flex-col pt-1 border-t border-slate-200/40">
                        <p className="flex items-center">
                          <span className="font-bold text-gray-900 pr-1 select-none">Corresponding Author:</span>
                          <span 
                            key={isEditing ? "edit-corr-email" : "view-corr-email"}
                            contentEditable={isEditing}
                            suppressContentEditableWarning
                            onBlur={(e) => {
                              setPaper(prev => ({ ...prev, correspondingEmail: e.currentTarget.textContent || "" }));
                            }}
                            className={`underline decoration-1 select-all font-mono text-[95%] transition-all ${
                              isEditing 
                                ? "ring-2 ring-blue-500 ring-dashed cursor-text bg-blue-50/10 px-1 rounded-md" 
                                : ""
                            }`}
                          >
                            {paper.correspondingEmail || "N/A"}
                          </span>
                        </p>
                        
                        <p className="flex items-center">
                          <span className="font-bold text-gray-900 pr-1 select-none">Published Date:</span>
                          <span>{paper.publishedDate || "5/22/2025"}</span>
                        </p>

                        <p className="flex items-center text-[95%]">
                          <span className="underline decoration-1 font-semibold select-all text-[#1b365d] cursor-pointer">
                            {paper.doi || "https://doi.org/10.17605/OSF.IO/Q2T6W"}
                          </span>
                        </p>
                      </div>

                    </div>

                    {/* ABSTRACT BLOCK HEADLINE */}
                    <div id="abstract-view-block" className="mt-6 space-y-3 select-all leading-normal">
                      <p className="text-[0.85em] font-serif-body text-gray-800 text-justify">
                        <span className="font-serif-logo font-bold text-[0.95em] uppercase text-slate-900 select-none pr-1">Abstract: </span>
                        <span
                          key={isEditing ? "edit-abstract" : "view-abstract"}
                          contentEditable={isEditing}
                          suppressContentEditableWarning
                          onBlur={(e) => {
                            setPaper(prev => ({ ...prev, abstract: e.currentTarget.textContent || "" }));
                          }}
                          className={`transition-all duration-200 ${
                            isEditing 
                              ? "ring-2 ring-blue-500 ring-dashed cursor-text bg-blue-50/10 p-1 rounded-md inline-block w-full" 
                              : ""
                          }`}
                        >
                          {paper.abstract}
                        </span>
                      </p>
                      {/* Graphical Abstract / Figures above keywords removed permanently */}

                      <p className="text-[0.85em] font-serif-body text-gray-800 text-justify">
                        <span className="font-serif-logo font-bold text-[0.95em] uppercase text-slate-900 select-none pr-1">Keywords: </span>
                        <span
                          key={isEditing ? "edit-keywords" : "view-keywords"}
                          contentEditable={isEditing}
                          suppressContentEditableWarning
                          onBlur={(e) => {
                            const val = e.currentTarget.textContent || "";
                            const list = val.split(",").map(v => v.trim()).filter(Boolean);
                            setPaper(prev => ({ ...prev, keywords: list }));
                          }}
                          className={`font-sans font-medium text-[92%] text-gray-650 transition-all duration-200 ${
                            isEditing 
                              ? "ring-2 ring-blue-500 ring-dashed cursor-text bg-blue-50/10 px-1 rounded-md inline-block" 
                              : ""
                          }`}
                        >
                          {paper.keywords.join(", ")}
                        </span>
                      </p>
                    </div>

                  </div>

                  {/* Header page footer */}
                  <div className="border-t border-slate-200 mt-6 pt-2 text-[8px] font-sans text-gray-400 select-none grid grid-cols-3 w-full items-center no-print-footer">
                    <div className="font-bold uppercase tracking-wider text-left">darsgah-e-ahlebait</div>
                    <div className="font-bold lowercase tracking-normal text-center">drabbas.org/{journal ? journal.toLowerCase() : "jns"}</div>
                    <div className="font-bold text-gray-650 text-right">Page 1 of {totalPagesCount}</div>
                  </div>

                </div>

                {/* PAGES 2+: BALANCED SCIENTIFIC SECTIONS AND FLOWING REFERENCES */}
                {contentPages.map((pageGroup, pgIdx) => {
                  const pageNo = 2 + pgIdx;
                  return (
                    <div 
                      key={pgIdx}
                      className={`separated-page bg-white w-full max-w-[21cm] min-h-[29.7cm] overflow-hidden relative flex flex-col justify-between ${
                        isDownloadingPdf 
                          ? "shadow-none border-none rounded-none m-0 p-[2cm]" 
                          : "shadow-2xl border border-slate-150 rounded-xl mb-2 p-[1.5cm] sm:p-[2cm] print:mb-0 print:border-none print:shadow-none print:rounded-none print:p-[2cm]"
                      }`}
                      style={{ 
                        fontSize: `${baseFontSize}px`,
                        lineHeight: spacingScale === "compact" ? "1.3" : spacingScale === "relaxed" ? "1.8" : "1.5"
                      }}
                    >
                      <div className="flex-1 flex flex-col justify-start">
                        {/* Page Inner Running Header */}
                        <div className="flex justify-between items-center border-b border-slate-200 pb-1.5 mb-4 text-[0.75em] font-sans font-semibold text-gray-500 uppercase select-none tracking-normal">
                          <div className="truncate max-w-[325px] font-sans" title={paper.title}>
                            {paper.title.length > 55 ? paper.title.substring(0, 52) + "..." : paper.title}
                          </div>
                          <div>
                            {journal === "JNS" ? "Journal of Natural Sciences" : journal === "JBS" ? "Journal of Biotechnological Sciences" : "The Journal of Islam and Science"}
                          </div>
                        </div>

                        {/* SCIENTIFIC BODY CONTENT FOR THIS PAGE */}
                        <div 
                          className={`font-serif-body text-[0.85em] text-gray-800 text-justify flex-1 ${
                            layoutColumns === "double" ? "academic-columns h-full max-h-[22.5cm]" : "space-y-2"
                          }`}
                        >
                          {pageGroup.map((block, bIdx) => {
                            if (block.type === "section") {
                              const { section, originalIndex } = block;
                              const sectionTables = paper.tables?.filter(t => t.sectionIndex !== undefined && t.sectionIndex !== null && Number(t.sectionIndex) === originalIndex) || [];
                              const sectionImages = paper.images?.filter(img => img.sectionIndex !== undefined && img.sectionIndex !== null && Number(img.sectionIndex) === originalIndex) || [];
                              
                              return (
                                <div key={`sec-full-${originalIndex}`} className={`${layoutColumns === "double" ? "break-inside-avoid mb-4" : "mb-5"}`}>
                                  <h3 
                                    key={isEditing ? `edit-heading-${originalIndex}` : `view-heading-${originalIndex}`}
                                    className={`font-serif-logo font-bold uppercase tracking-wide text-left text-[1.10em] mt-7 mb-2 border-b border-gray-100 pb-0.5 select-all transition-all duration-200 ${
                                      isEditing 
                                        ? "ring-2 ring-blue-500 ring-dashed cursor-text bg-blue-50/10 p-1 rounded-md inline-block w-full" 
                                        : ""
                                    }`}
                                    style={{ color: accentColorHex }}
                                    contentEditable={isEditing}
                                    suppressContentEditableWarning
                                    onBlur={(e) => {
                                      const val = e.currentTarget.textContent || "";
                                      setPaper(prev => {
                                        const nextSec = [...prev.sections];
                                        nextSec[originalIndex] = { ...nextSec[originalIndex], heading: val };
                                        return { ...prev, sections: nextSec };
                                      });
                                    }}
                                  >
                                    {section.heading}
                                  </h3>
                                  
                                  {/* Raw text compiler for edit mode vs compiled markdown elements for preview */}
                                  <div 
                                    key={isEditing ? `edit-body-${originalIndex}` : `view-body-${originalIndex}`}
                                    className={`leading-relaxed select-all transition-all duration-200 ${
                                      isEditing 
                                        ? "ring-2 ring-blue-500 ring-dashed cursor-text bg-blue-50/10 p-2 rounded-md font-mono text-[10px] whitespace-pre-wrap text-slate-800" 
                                        : ""
                                    }`}
                                    contentEditable={isEditing}
                                    suppressContentEditableWarning
                                    onBlur={(e) => {
                                      const val = e.currentTarget.innerText || "";
                                      setPaper(prev => {
                                        const nextSec = [...prev.sections];
                                        nextSec[originalIndex] = { ...nextSec[originalIndex], body: val };
                                        return { ...prev, sections: nextSec };
                                      });
                                    }}
                                  >
                                    {isEditing ? section.body : renderFormattedBody(section.body)}
                                  </div>
 
                                  {/* LaTeX Tables inside section */}
                                  {sectionTables.map((tbl, tIdx) => renderAcademicTable(tbl, originalIndex, tIdx, false))}
 
                                  {/* High fidelity vector SVG diagrams */}
                                  {sectionImages.map((img, iIdx) => renderAcademicFigure(img, originalIndex, iIdx, false))}
                                </div>
                              );
                            } else if (block.type === "section-heading") {
                              const { heading, originalIndex } = block;
                              return (
                                <div key={`sec-heading-${originalIndex}-${bIdx}`} className="mt-4 mb-2 break-inside-avoid">
                                  <h3 
                                    className="font-serif-logo font-bold uppercase tracking-wide text-left text-[1.10em] border-b border-gray-100 pb-0.5 select-all"
                                    style={{ color: accentColorHex }}
                                  >
                                    {heading}
                                  </h3>
                                </div>
                              );
                            } else if (block.type === "section-paragraph") {
                              const { body, originalIndex, isContinuation } = block;
                              return (
                                <div
                                  key={`sec-para-${originalIndex}-${bIdx}`}
                                  className={`leading-relaxed select-all text-justify w-full ${
                                    isContinuation ? "mb-0 pb-0" : "mb-1"
                                  }`}
                                >
                                  {renderFormattedBody(body, isContinuation)}
                                </div>
                              );
                            } else if (block.type === "section-table") {
                              const { table, originalIndex, tableIndex } = block;
                              return (
                                <div key={`sec-table-${originalIndex}-${tableIndex}-${bIdx}`} className="break-inside-avoid my-4 w-full">
                                  {renderAcademicTable(table, originalIndex, tableIndex, false)}
                                </div>
                              );
                            } else if (block.type === "section-image") {
                              const { image, originalIndex, imageIndex } = block;
                              return (
                                <div key={`sec-image-${originalIndex}-${imageIndex}-${bIdx}`} className="break-inside-avoid my-4 w-full">
                                  {renderAcademicFigure(image, originalIndex, imageIndex, false)}
                                </div>
                              );
                            } else if (block.type === "references-header") {
                              return (
                                <div key="references-header" className="mt-8 mb-2 break-inside-avoid">
                                  <h3 
                                    className="font-serif-logo font-bold uppercase tracking-wide text-left text-[1.10em] border-b border-gray-100 pb-0.5 select-none"
                                    style={{ color: accentColorHex }}
                                  >
                                    References
                                  </h3>
                                </div>
                              );
                            } else if (block.type === "reference-item") {
                              const { refText, refIndex } = block;
                              return (
                                <div key={`ref-item-${refIndex}`} className="flex items-start select-all text-justify mb-2 pr-2 break-inside-avoid">
                                  <span
                                    key={isEditing ? `edit-ref-${refIndex}` : `view-ref-${refIndex}`}
                                    contentEditable={isEditing}
                                    suppressContentEditableWarning
                                    onBlur={(e) => {
                                      const val = e.currentTarget.textContent || "";
                                      setPaper(prev => {
                                        const nextRefs = [...(prev.references || [])];
                                        nextRefs[refIndex] = val;
                                        return { ...prev, references: nextRefs };
                                      });
                                    }}
                                    className={`text-[95%] w-full transition-all duration-200 ${
                                      isEditing 
                                        ? "ring-2 ring-blue-500 ring-dashed cursor-text bg-blue-50/10 px-1 rounded-md" 
                                        : ""
                                    }`}
                                  >
                                    {refText}
                                  </span>
                                </div>
                              );
                            } else if (block.type === "supplementary-header") {
                              return (
                                <div key="supplementary-header" className="mt-8 mb-2 break-inside-avoid">
                                  <h3 
                                    className="font-serif-logo font-bold uppercase tracking-wide text-left text-[1.10em] border-b border-gray-100 pb-0.5 select-none"
                                    style={{ color: accentColorHex }}
                                  >
                                    Supplementary Materials
                                  </h3>
                                  <p className="font-sans text-[10px] text-slate-500 uppercase tracking-wider text-left mb-2 select-none">Appendix / Unassigned Figures & Data Tables</p>
                                </div>
                              );
                            } else if (block.type === "supplementary-table") {
                              const { table, tableIndex } = block;
                              return renderAcademicTable(table, -1, tableIndex, true);
                            } else if (block.type === "supplementary-image") {
                              const { image, imageIndex } = block;
                              return renderAcademicFigure(image, -1, imageIndex, true);
                            }
                            return null;
                          })}
                        </div>
                      </div>

                      {/* Running Page Footer */}
                      <div className="border-t border-slate-200 mt-6 pt-2 text-[8px] font-sans text-gray-400 select-none grid grid-cols-3 w-full items-center no-print-footer">
                        <div className="font-bold uppercase tracking-wider text-left">darsgah-e-ahlebait</div>
                        <div className="font-bold lowercase tracking-normal text-center">drabbas.org/{journal ? journal.toLowerCase() : "jns"}</div>
                        <div className="font-bold text-gray-650 text-right">Page {pageNo} of {totalPagesCount}</div>
                      </div>
                    </div>
                  );
                })}

              </div>
            );
          })()}

          {/* FLOATING OVERLAY TOOLS */}
          <div className="no-print mt-6 mb-12 flex space-x-2 select-none">
            <button 
              onClick={() => setShowPdfDownloadModal(true)}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
              title="Shortcut: Trigger System Print Interface"
            >
              <Printer className="w-4 h-4 text-slate-700" />
            </button>
            <div className="h-10 px-4 bg-white border border-slate-200 shadow-md rounded-full flex items-center space-x-4 text-[10px] font-bold uppercase tracking-wider text-slate-650">
              <span className="text-slate-400">Options:</span>
              <div className="h-4 w-px bg-slate-200"></div>
              <button 
                className="hover:text-slate-900 transition-colors cursor-pointer uppercase font-extrabold text-[9px]" 
                onClick={() => setShowPdfDownloadModal(true)}
              >
                Print Vector PDF
              </button>
              <div className="h-4 w-px bg-slate-200"></div>
              <button 
                className="hover:text-slate-900 transition-colors cursor-pointer uppercase font-extrabold text-[9px]" 
                onClick={() => setLayoutColumns(layoutColumns === "single" ? "double" : "single")}
              >
                {layoutColumns === "single" ? "Split Columns" : "Single Column"}
              </button>
            </div>
          </div>

          {/* Prompt banner warning on page limits */}
          <p className="no-print text-[11px] text-gray-400 mt-0 pb-12 flex items-center space-x-1 select-none">
            <Info className="w-3.5 h-3.5" />
            <span>Design complies perfectly to Darsgah-e-Ahlebait Guidelines. Export to PDF uses standard A4 size output.</span>
          </p>

        </section>

        </main>
      ) : (
        <main className="flex-1 w-full bg-slate-50 overflow-y-auto no-print select-text">
          {renderProjectsView()}
        </main>
      )}

      {/* PDF DOWNLOAD SETTINGS GUIDE MODAL */}
      <AnimatePresence>
        {showPdfDownloadModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[9999] p-4 no-print">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 flex flex-col space-y-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Download className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Download Academic PDF</h3>
                    <p className="text-[10px] text-slate-500 font-medium">Follow prompt guidelines below</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowPdfDownloadModal(false)}
                  className="w-7 h-7 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-slate-650 font-medium">
                {/* Sandbox Info Alert */}
                <div className="bg-blue-50 border border-blue-200 text-blue-800 p-3 rounded-xl flex items-start space-x-2 leading-relaxed">
                  <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold block">📡 Browser Preview Notice:</span>
                    Since you are viewing this app in an iframe, direct downloads may be blocked by sandboxing. For a seamless direct download, click the <strong className="text-blue-900">"Open in new tab"</strong> button in the top-right corner of your screen!
                  </div>
                </div>

                <p className="text-slate-500 leading-relaxed font-sans">
                  Alternatively, the built-in system printer generates a <strong>flawless vector PDF</strong> instantly:
                </p>

                <div className="space-y-2.5 bg-slate-50 p-4 rounded-xl border border-slate-100/60">
                  <div className="flex items-start space-x-2 text-slate-750">
                    <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-sans font-extrabold flex items-center justify-center mt-0.5 text-[9px]">1</div>
                    <div className="flex-1">
                      <span className="font-extrabold text-slate-800">Destination:</span> Set to <span className="bg-slate-200 px-1.5 py-0.5 rounded font-mono text-[9px] text-indigo-950 font-semibold">Save as PDF</span>.
                    </div>
                  </div>
                  <div className="flex items-start space-x-2 text-slate-750">
                    <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-sans font-extrabold flex items-center justify-center mt-0.5 text-[9px]">2</div>
                    <div className="flex-1">
                      <span className="font-extrabold text-slate-800">Paper & Layout:</span> Select <span className="font-extrabold text-slate-850">A4 Portrait</span>.
                    </div>
                  </div>
                  <div className="flex items-start space-x-2 text-slate-750">
                    <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-sans font-extrabold flex items-center justify-center mt-0.5 text-[9px]">3</div>
                    <div className="flex-1">
                      <span className="font-extrabold text-slate-800">Margins:</span> Set to <span className="font-extrabold text-slate-850">None</span> or <span className="font-extrabold text-slate-855">Minimum</span>.
                    </div>
                  </div>
                  <div className="flex items-start space-x-2 text-slate-750">
                    <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-sans font-extrabold flex items-center justify-center mt-0.5 text-[9px]">4</div>
                    <div className="flex-1">
                      <span className="font-extrabold text-slate-800">Background Graphics:</span> Must be <span className="font-extrabold text-emerald-600">CHECKED</span> to print figures & charts!
                    </div>
                  </div>
                  <div className="flex items-start space-x-2 text-slate-750">
                    <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-sans font-extrabold flex items-center justify-center mt-0.5 text-[9px]">5</div>
                    <div className="flex-1">
                      <span className="font-extrabold text-slate-800">Headers and Footers:</span> Must be <span className="font-extrabold text-rose-600">UNCHECKED</span> to completely block default browser URLs, page titles, and <code className="bg-rose-50 px-1 py-0.5 font-mono text-[9px] text-rose-700 rounded select-all">localhost:3000</code> text from showing at the top or bottom!
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleDirectPdfDownload}
                  disabled={isDownloadingPdf}
                  className={`w-full py-3 px-4 bg-[#1b365d] hover:bg-[#12243f] text-white rounded-xl font-bold uppercase text-xs tracking-wider transition-colors flex items-center justify-center space-x-2 shadow-md outline-none cursor-pointer ${
                    isDownloadingPdf ? "opacity-75 cursor-not-allowed" : ""
                  }`}
                >
                  {isDownloadingPdf ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Generating PDF Sheets...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Download PDF Directly</span>
                    </>
                  )}
                </button>

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="flex-shrink mx-3 text-[9px] text-slate-400 font-extrabold uppercase tracking-widest">or</span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setShowPdfDownloadModal(false)}
                    className="py-2 px-3 border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-xl font-extrabold uppercase text-[9px] tracking-wider transition-colors outline-none cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setShowPdfDownloadModal(false);
                      setTimeout(() => window.print(), 180);
                    }}
                    className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-extrabold uppercase text-[9px] tracking-wider transition-colors flex items-center justify-center space-x-1 outline-none cursor-pointer border border-slate-250"
                  >
                    <Printer className="w-3 h-3 text-slate-700" />
                    <span>System Print</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
