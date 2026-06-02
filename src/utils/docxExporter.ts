import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  ShadingType,
} from "docx";

export interface PaperTable {
  id?: string;
  caption: string;
  headers: string[];
  rows: string[][];
  sectionIndex?: number;
}

export interface PaperImage {
  id?: string;
  caption: string;
  description: string;
  url?: string;
  chartType?: "bar" | "line" | "pie" | "";
  chartData?: { label: string; value: number }[];
  sectionIndex?: number;
}

export interface PaperData {
  title: string;
  paperType: string;
  authors: string[];
  titleAuthors?: string[];
  affiliations: string[];
  authorAssociation?: { authorIndex: number; affiliationIndices: number[] }[];
  correspondingEmail?: string;
  abstract: string;
  keywords: string[];
  journalRecommendation?: string; // JNS, JBS, JIS
  volume?: string;
  issue?: string;
  pages?: string;
  year?: string;
  doi?: string;
  publishedDate?: string;
  sections: { heading: string; body: string }[];
  references: string[];
  tables?: PaperTable[];
  images?: PaperImage[];
}

// Preset configurations for Darsgah-e-Ahlebait Journals
export const JOURNAL_PRESETS = {
  JNS: {
    id: "JNS",
    shortName: "JNS",
    name: "JOURNAL OF NATURAL SCIENCES",
    issn: "2308-5061",
    starColor: "2563EB", // Blue (hex code for docx)
    starColorHex: "#2563EB",
    starUnicode: "★",
    borderColor: "1E3A8A", // Deep Navy
  },
  JBS: {
    id: "JBS",
    shortName: "JBS",
    name: "JOURNAL OF BIOTECHNOLOGICAL SCIENCES",
    issn: "2308-0043", // Same ISSN as requested in image, but with JBS name
    starColor: "DC2626", // Red
    starColorHex: "#DC2626",
    starUnicode: "★",
    borderColor: "991B1B", // Deep Red
  },
  JIS: {
    id: "JIS",
    shortName: "JIS",
    name: "THE JOURNAL OF ISLAM AND SCIENCE",
    issn: "", // Or customizable ISSN
    starColor: "16A34A", // Green
    starColorHex: "#16A34A",
    starUnicode: "★",
    borderColor: "166534", // Deep Green
  },
};

export async function exportPaperToDocx(data: PaperData, journalId: "JNS" | "JBS" | "JIS" = "JNS", layout: "single" | "double" = "single"): Promise<Blob> {
  const preset = JOURNAL_PRESETS[journalId] || JOURNAL_PRESETS.JNS;

  const tAuthors = data.titleAuthors || data.authors || [];
  const authorsText = tAuthors.map((name, idx) => {
    // Find associated affiliation numbers
    const assoc = data.authorAssociation?.find(a => a.authorIndex === idx);
    const superscripts = assoc ? assoc.affiliationIndices.map(ai => ai + 1).join(",") : "";
    return `${name}${superscripts ? `^${superscripts}` : ""}`;
  }).join(", ");

  // Create document
  const doc = new Document({
    sections: [
      {
        properties: {
          // Adjust margins: left/right 1 inch, top/bottom 1 inch
          page: {
            margin: {
              top: 1440, // 1 inch
              bottom: 1440,
              left: 1440,
              right: 1440,
            },
          },
        },
        children: [
          // 1. Right Side Tiny Metainfo Block (REVIEW PAPER, Authors details)
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            children: [
              new TextRun({
                text: `${data.paperType || "REVIEW PAPER"}\n`,
                size: 16, // 8pt
                font: "Calibri",
                bold: true,
              }),
              new TextRun({
                text: `${data.authors[0] || "Author"} et al. Volume [${data.volume || "13"}]; Issue [${data.issue || "1"}] :${data.pages || "1-10"} (${data.year || "2026"})`,
                size: 16,
                font: "Calibri",
                italics: true,
              }),
            ],
            spacing: { after: 100 },
          }),

          // 2. Main Header Board (Table)
          new Table({
            width: {
              size: 100,
              type: WidthType.PERCENTAGE,
            },
            borders: {
              top: { style: BorderStyle.NONE, size: 0, color: "auto" },
              bottom: { style: BorderStyle.SINGLE, size: 12, color: preset.borderColor }, // solid line below
              left: { style: BorderStyle.NONE, size: 0, color: "auto" },
              right: { style: BorderStyle.NONE, size: 0, color: "auto" },
              insideVertical: { style: BorderStyle.NONE, size: 0, color: "auto" },
              insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "auto" },
            },
            rows: [
              new TableRow({
                children: [
                  // Left Cell: Star + "DARSGAH-E-AHLEBAIT"
                  new TableCell({
                    width: {
                      size: 30,
                      type: WidthType.PERCENTAGE,
                    },
                    children: [
                      new Paragraph({
                        alignment: AlignmentType.CENTER,
                        children: [
                          new TextRun({
                            text: "★\n",
                            size: 72, // large star
                            color: preset.starColor,
                            font: "Times New Roman",
                          }),
                          new TextRun({
                            text: "DARSGAH-E-AHLEBAIT",
                            size: 16, // 8pt
                            color: preset.starColor,
                            font: "Calibri",
                            bold: true,
                          }),
                        ],
                      }),
                    ],
                  }),
                  // Right Cell: Logo text + Sub-description
                  new TableCell({
                    width: {
                      size: 70,
                      type: WidthType.PERCENTAGE,
                    },
                    children: [
                      new Paragraph({
                        alignment: AlignmentType.RIGHT,
                        children: [
                          new TextRun({
                            text: "darsgah-e-ahlebait\n",
                            size: 64, // 32pt
                            color: "1E3A8A", // Slate Navy
                            font: "Times New Roman",
                          }),
                          new TextRun({
                            text: "Center for Advanced Islamic & Modern Scientific Research",
                            size: 24, // 12pt
                            color: "4B5563", // Gray
                            font: "Calibri",
                          }),
                        ],
                        spacing: { before: 120 },
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          // 3. Spacing and Journal Tag Line
          new Paragraph({
            spacing: { before: 200, after: 200 },
            children: [
              new TextRun({
                text: `${preset.name} (${preset.shortName}) ISSN: `,
                size: 22, // 11pt
                bold: true,
                font: "Calibri",
              }),
              new TextRun({
                text: preset.issn,
                size: 22,
                bold: true,
                underline: {},
                font: "Calibri",
              }),
            ],
          }),

          // 4. Large Bold Paper Title
          new Paragraph({
            spacing: { after: 250 },
            children: [
              new TextRun({
                text: data.title.toUpperCase(),
                size: 32, // 16pt
                bold: true,
                font: "Times New Roman",
                color: "111827",
              }),
            ],
          }),

          // 5. Stylized Left-bordered Metadata Block Table (Mimics highlighted left border)
          new Table({
            width: {
              size: 100,
              type: WidthType.PERCENTAGE,
            },
            borders: {
              top: { style: BorderStyle.NONE, size: 0, color: "auto" },
              bottom: { style: BorderStyle.NONE, size: 0, color: "auto" },
              right: { style: BorderStyle.NONE, size: 0, color: "auto" },
              left: { style: BorderStyle.SINGLE, size: 24, color: preset.borderColor }, // Thicker accent border
            },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    shading: {
                      fill: journalId === "JNS" ? "F0F4F8" : journalId === "JBS" ? "FEF2F2" : "F0FDF4", // BG color
                      type: ShadingType.CLEAR,
                    },
                    margins: {
                      top: 140,
                      bottom: 140,
                      left: 180,
                      right: 180,
                    },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: authorsText,
                            bold: true,
                            size: 24,
                            font: "Times New Roman",
                          }),
                        ],
                        spacing: { after: 80 },
                      }),
                      ...data.affiliations.map((aff, affIdx) => {
                        return new Paragraph({
                          children: [
                            new TextRun({
                              text: `${affIdx + 1} ${aff}`,
                              size: 18,
                              font: "Calibri",
                              color: "4B5563",
                            }),
                          ],
                          spacing: { after: 40 },
                        });
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: `Corresponding Author: `,
                            bold: true,
                            size: 18,
                            font: "Calibri",
                          }),
                          new TextRun({
                            text: data.correspondingEmail || "N/A",
                            underline: {},
                            size: 18,
                            font: "Calibri",
                            color: "1E3A8A",
                          }),
                        ],
                        spacing: { before: 80, after: 40 },
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: `Published Date: `,
                            bold: true,
                            size: 18,
                            font: "Calibri",
                          }),
                          new TextRun({
                            text: data.publishedDate || "Pending Publication",
                            size: 18,
                            font: "Calibri",
                          }),
                        ],
                        spacing: { after: 40 },
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: data.doi || "https://doi.org/10.17605/OSF.IO",
                            underline: {},
                            size: 18,
                            font: "Calibri",
                            color: "1E3A8A",
                          }),
                        ],
                        spacing: { after: 40 },
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          // 6. Spacing before abstract
          new Paragraph({
            spacing: { before: 200 },
          }),

          // 7. Abstract and Keywords Header & Section
          new Paragraph({
            children: [
              new TextRun({
                text: "Abstract: ",
                bold: true,
                size: 22,
                font: "Times New Roman",
              }),
              new TextRun({
                text: data.abstract,
                size: 20,
                font: "Lora",
              }),
            ],
            spacing: { after: 120 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: "Keywords: ",
                bold: true,
                size: 20,
                font: "Times New Roman",
              }),
              new TextRun({
                text: data.keywords.join(", "),
                size: 20,
                font: "Lora",
              }),
            ],
            spacing: { after: 250 },
          }),

          // 8. Body Sections
          ...data.sections.flatMap((section) => [
            new Paragraph({
              children: [
                new TextRun({
                  text: section.heading.toUpperCase(),
                  bold: true,
                  size: 24,
                  font: "Times New Roman",
                  color: preset.borderColor,
                }),
              ],
              spacing: { before: 200, after: 100 },
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: section.body,
                  size: 22,
                  font: "Lora",
                }),
              ],
              spacing: { after: 150 },
            }),
          ]),

          // 9. References Section if present
          ...(data.references && data.references.length > 0
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: "REFERENCES",
                      bold: true,
                      size: 24,
                      font: "Times New Roman",
                      color: preset.borderColor,
                    }),
                  ],
                  spacing: { before: 250, after: 120 },
                }),
                ...data.references.map((ref, idx) => {
                  return new Paragraph({
                    children: [
                      new TextRun({
                        text: `[${idx + 1}]  `,
                        bold: true,
                        size: 20,
                        font: "Times New Roman",
                      }),
                      new TextRun({
                        text: ref,
                        size: 18,
                        font: "Lora",
                      }),
                    ],
                    spacing: { after: 80 },
                  });
                }),
              ]
            : []),
        ],
      },
    ],
  });

  return await Packer.toBlob(doc);
}
