export const SITE = {
  name: "Sanya Badole",
  title: "MS Bioinformatics | Drug Discovery & Single-Cell Genomics",
  tagline:
    "Passionate about leveraging computational methods to advance drug discovery and single-cell genomics. Currently pursuing my MS in Bioinformatics with hands-on experience in multi-omics analysis and pharmaceutical R&D.",
  githubUsername: "sanyabadole",
  email: "sanyabadole1@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/sanya-badole/",
  university: "graduating May 2026",
  location: "Atlanta, GA",
  resumePath: "/resume.pdf",
  profileImagePath: "/profile.jpeg",
} as const;

export const HERO_SUBTITLES = [
  "Bioinformatics Software Engineer",
  "Single-Cell Genomics Specialist",
  "Drug Discovery Researcher",
  "ML · NGS · Multi-Omics",
] as const;

export const FEATURED_REPOS = [
  "portfolio-website",
  "bioinformatics-pipeline",
  "single-cell-analysis",
  "drug-discovery-tool",
];

// Set NEXT_PUBLIC_FORMSPREE_FORM_ID in .env.local (get your form ID at https://formspree.io/)
export const CONTACT_FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? "YOUR_FORM_ID";

export const FUN_FACTS = [
  { value: 15, suffix: "+", label: "Projects Completed" },
  { value: 30, suffix: "+", label: "Technologies Used" },
  { value: 4, suffix: "+", label: "Publications / Presentations" },
  { value: 3.77, suffix: "", label: "GPA" },
];

export const SKILL_CATEGORIES = {
  languages: ["Python", "R", "Bash", "Java", "JavaScript", "TypeScript"],
  bioinformatics: [
    "Seurat",
    "Scanpy",
    "Cellranger",
    "DESeq2",
    "STAR",
    "GATK",
    "Nextflow",
    "Snakemake",
  ],
  frameworks: [
    "Docker",
    "Podman",
    "Singularity",
    "Conda",
    "Mamba",
    "Jupyter",
    "VS Code",
  ],
  cloudHpc: ["AWS", "Azure", "SLURM", "OpenShift"],
  standards: ["FHIR", "HL7", "OMOP CDM"],
  databases: ["NCBI", "GEO", "TCGA", "STRING"],
} as const;

export const TIMELINE_ITEMS = [
  {
    type: "work" as const,
    title: "Bioinformatics Software Engineer · Digital Transformation Intern",
    organization: "Boehringer Ingelheim",
    location: "Ridgefield, CT",
    startDate: "May 2025",
    endDate: "Nov 2025",
    description: [
      "Built end-to-end bioinformatics pipelines in Python processing large-scale multi-modal NGS data with 95% test coverage and automated QA protocols",
      "Deployed production tools on cloud CI/CD infrastructure; contributed consistently to Agile/Scrum development cycles including code and design reviews",
      "Processed and curated single-cell datasets to support cross-functional collaboration between computational scientists and immunologists",
    ],
    logo: "/placeholder-logo.svg",
  },
  {
    type: "work" as const,
    title: "Graduate Research Assistant · Bhasin Lab",
    organization: "Georgia Institute of Technology",
    location: "Atlanta, GA",
    startDate: "Aug 2024",
    endDate: "May 2025",
    description: [
      "Built scalable single-cell pipelines integrating scRNA-seq, scATAC-seq, and spatial transcriptomics across hundreds of samples on HPC/SLURM infrastructure",
      "Applied ensemble ML methods (Harmony, scVI, Seurat) for batch correction and cell type classification, uncovering novel tumor-immune interactions",
      "Applied dimensionality reduction, clustering, and gene regulatory network inference to characterize immune cell populations across large-scale single-cell atlases",
    ],
    logo: "/placeholder-logo.svg",
  },
  {
    type: "work" as const,
    title: "Bioinformatics Analyst",
    organization: "Eminent Biosciences",
    location: "Indore, India",
    startDate: "Jun 2023",
    endDate: "Aug 2024",
    description: [
      "Engineered high-throughput cheminformatics workflows processing large compound libraries for virtual screening, molecular docking, and in-silico ADMET analysis for drug candidate prioritization",
      "Developed automated RNA-seq analysis pipelines using Python and R (DESeq2, edgeR) with standardized QC protocols across 100+ samples for biomarker discovery applications",
      "Built multimodal deep learning models (PyTorch, scikit-learn) integrating genomic and imaging features, achieving 89% prediction accuracy for therapeutic target identification",
    ],
    logo: "/placeholder-logo.svg",
  },
  {
    type: "work" as const,
    title: "Industrial Trainee · Microbiology Lab",
    organization: "Symbiotech Pharmalab Pvt. Ltd.",
    location: "Rau, India",
    startDate: "Jun 2022",
    endDate: "Aug 2022",
    description: [
      "Maintained, reviewed, and corrected Standard Operating Procedures (SOPs) to ensure compliance with laboratory protocols and quality standards",
      "Prepared and validated reagents and solutions for routine microbiology workflows and experimental assays",
      "Gained hands-on training with laboratory instrumentation and equipment in a pharmaceutical production environment",
    ],
    logo: "/placeholder-logo.svg",
  },
  {
    type: "education" as const,
    title: "M.S. Bioinformatics · GPA 9.8/10.0",
    organization: "Georgia Institute of Technology",
    location: "Atlanta, GA",
    startDate: "Aug 2024",
    endDate: "Expected May 2026",
    description: [
      "Relevant Coursework: Machine Learning in Computational Biology, Computational Genomics, Applied Bioinformatics & Genomics, Biostatistics, Drug Discovery, Health Informatics, Reproducible Bioinformatics, Database Systems, Human Evolutionary Genomics, Data & Visual Analytics",
    ],
    logo: "/placeholder-logo.svg",
  },
  {
    type: "education" as const,
    title: "B.Tech/B.Sc. Biotechnology · GPA 4.0/4.0",
    organization: "Dr. D.Y. Patil Biotechnology & Bioinformatics Institute",
    location: "Pune, India",
    startDate: "2020",
    endDate: "Jun 2024",
    description: [
      "Relevant Coursework: Cancer Biology, Immunology, Molecular Modelling & Drug Design, Structural Biology, rDNA Technology, Stem Cell Technology, Cell Biology, Biochemistry, Microbiology — with hands-on wet lab training across all core disciplines",
    ],
    logo: "/placeholder-logo.svg",
  },
];

// Add PDF/slides to public/papers/ and use the same filenames in link (e.g. /papers/gbm-recurrence-2026.pdf)
export const PUBLICATIONS = [
  {
    title: "Targeting the GBM Recurrence Program: ErbB4 as a Therapeutic Node in Chemotherapy-Resistant Glioblastoma",
    venue: "BIOS 4500 / BIOL 8803: Drug Discovery · Georgia Tech",
    date: "February 23, 2026",
    authors: "Sanya Badole",
    abstract:
      "Analyzed 128,670 single cells across 76 GBM patients to identify a 28-gene recurrence signature enriched in NPC_neuronallike cells, which expand 6.4-fold at relapse. Demonstrated that temozolomide chemotherapy directly selects for this program via ERBB4-NRG autocrine signaling, and proposed a combination therapy of Afatinib (ERBB4 inhibitor) + Prexasertib (CHK1/2 inhibitor) to eliminate chemotherapy-resistant survivors.",
    link: "/papers/gbm-recurrence-erbb4-2026.pdf",
    linkLabel: "View slides",
  },
  {
    title: "Glioblastoma: A Therapeutic Challenge — Selected Disease Presentation",
    venue: "BIOS 4500 / BIOL 8803: Drug Discovery · Georgia Tech",
    date: "February 2, 2026",
    authors: "Sanya Badole",
    abstract:
      "Comprehensive disease analysis of WHO Grade IV IDH-wildtype glioblastoma covering epidemiology, clinical presentation, molecular classification (IDH, MGMT, TERT), and current standard of care. Evaluated unmet medical need and rationale for novel drug discovery targeting tumor recurrence and treatment resistance.",
    link: "/papers/gbm-therapeutic-challenge-2026.pdf",
    linkLabel: "View slides",
  },
  {
    title: "RxBiome — Pharmacomicrobiomics Drug Discovery Platform",
    venue: "Reproducible Bioinformatics",
    date: "",
    authors: "Sanya Badole",
    abstract:
      "Designed a microbiome-based drug discovery platform exploring how gut microbiome composition influences drug metabolism, efficacy, and toxicity. Proposed a computational framework integrating multi-omics data to identify microbiome-derived therapeutic targets and optimize drug response predictions.",
    link: "/papers/rxbiome-pharmacomicrobiomics.pdf",
    linkLabel: "View project",
  },
  {
    title: "Integrated Single-Cell Analysis & Visualization Platform",
    venue: "CS 6241: Data & Visual Analytics · Georgia Tech",
    date: "",
    authors: "Sanya Badole",
    abstract:
      "Built a unified, scalable scRNA-seq analysis platform integrating Scanpy, PHATE, TriMap, UMAP, and t-SNE with an interactive Dash dashboard. Processed 100,000+ cells end-to-end with automated QC, dimensionality reduction, and interactive gene expression visualization, designed to be accessible to non-programmer researchers.",
    link: "/papers/sc-analysis-visualization-platform.pdf",
    linkLabel: "View project",
  },
  {
    title: "Bacterial Virulence Prediction via Protein Structure & Machine Learning",
    venue: "CS 7641: Machine Learning · Georgia Tech",
    date: "",
    authors: "Sanya Badole",
    abstract:
      "Developed a computational pipeline combining AlphaFold2 structural embeddings with an ensemble ML classifier (Random Forest, XGBoost, CatBoost, LightGBM) to predict bacterial virulence across diverse species. Achieved 87.4% test accuracy and AUC of 0.94, demonstrating that 3D protein structure outperforms sequence-only models and identifying structural stability (pLDDT) and hydrogen-bond density as key virulence predictors.",
    link: "/papers/bacterial-virulence-ml.pdf",
    linkLabel: "View project",
  },
  {
    title: "High-Affinity Small Molecule CDK1 Inhibitors for the Treatment of Glioblastoma",
    venue: "B.Tech Thesis · Dr. D.Y. Patil Biotechnology & Bioinformatics Institute · 2024",
    date: "2024",
    authors: "Sanya Badole · Guided by Dr. Anuraj Nayarisseri",
    abstract:
      "Investigated CDK1 as a therapeutic target in glioblastoma through computational drug discovery, including molecular modelling, virtual screening, and small molecule inhibitor design to identify high-affinity drug candidates for GBM treatment.",
    link: "/papers/cdk1-gbm-thesis-2024.pdf",
    linkLabel: "View thesis",
  },
];

export const LANGUAGE_COLORS: Record<string, string> = {
  Python: "bg-blue-500/90",
  R: "bg-teal-500/90",
  Shell: "bg-green-600/90",
  JavaScript: "bg-yellow-500/90",
  TypeScript: "bg-blue-600/90",
  Java: "bg-orange-600/90",
  "Jupyter Notebook": "bg-orange-500/90",
  HTML: "bg-orange-400/90",
  CSS: "bg-pink-500/90",
  default: "bg-amber/90",
};
