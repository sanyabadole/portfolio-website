/**
 * Skills by category for the microscope slides / lens view.
 */

export interface SkillItem {
  name: string;
  level: number; // 1-5
  note: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  color: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "singlecell",
    label: "Single-Cell & Spatial Genomics",
    color: "#A34054",
    skills: [
      { name: "scRNA-seq", level: 5, note: "Scanpy, Seurat · 1M+ cells, 80+ datasets" },
      { name: "scATAC-seq", level: 4, note: "Chromatin accessibility · integrated with scRNA-seq" },
      { name: "VDJ-seq", level: 4, note: "Immune repertoire · Antibody Discovery" },
      { name: "CITE-seq", level: 4, note: "Feature barcoding · immune single-cell" },
      { name: "Spatial transcriptomics", level: 5, note: "10x Visium, Visium HD" },
      { name: "Bulk RNA-seq", level: 4, note: "DESeq2, edgeR · 100+ samples" },
      { name: "Multi-modal integration", level: 4, note: "scRNA + scATAC + spatial" },
      { name: "Variant annotation", level: 3, note: "dbSNP, ClinVar, dbVar, dbGaP" },
      { name: "NGS data analysis", level: 5, note: "End-to-end QC, alignment, quantification" },
    ],
  },
  {
    id: "coretools",
    label: "Core Bioinformatics Tools",
    color: "#903249",
    skills: [
      { name: "FastQC", level: 5, note: "Quality control for NGS data" },
      { name: "MultiQC", level: 5, note: "Aggregate QC reports across samples" },
      { name: "GATK", level: 4, note: "Variant calling best practices" },
      { name: "PLINK", level: 3, note: "Genotype data analysis" },
      { name: "STAR", level: 5, note: "RNA-seq alignment" },
      { name: "BWA", level: 4, note: "Short-read alignment" },
      { name: "SAMtools", level: 5, note: "SAM/BAM manipulation" },
      { name: "BEDtools", level: 5, note: "Genomic interval operations" },
      { name: "Trimmomatic", level: 4, note: "Adapter trimming, QC" },
      { name: "CellRanger", level: 5, note: "10x single-cell preprocessing" },
      { name: "featureCounts", level: 4, note: "Read counting" },
      { name: "HISAT2", level: 4, note: "Splice-aware alignment" },
    ],
  },
  {
    id: "frameworks",
    label: "Analysis Frameworks & Bioinformatics Tools",
    color: "#B06070",
    skills: [
      { name: "Seurat", level: 5, note: "Primary single-cell toolkit · R" },
      { name: "Scanpy", level: 5, note: "Primary single-cell toolkit · Python" },
      { name: "Harmony", level: 4, note: "Batch correction" },
      { name: "scVI", level: 4, note: "Deep generative models, integration" },
      { name: "MuData", level: 4, note: "Multi-modal data structures" },
      { name: "DESeq2", level: 5, note: "Differential expression · bulk and single-cell" },
      { name: "Monocle3", level: 4, note: "Trajectory analysis" },
      { name: "Slingshot", level: 4, note: "Lineage inference" },
      { name: "CellTypist", level: 4, note: "Cell type annotation" },
      { name: "ClusterProfiler", level: 4, note: "Pathway enrichment, gene ontology" },
      { name: "Immcantation Framework", level: 4, note: "B-cell receptor analysis" },
    ],
  },
  {
    id: "programming",
    label: "Programming & Software Development",
    color: "#E8A678",
    skills: [
      { name: "Python", level: 5, note: "pandas, NumPy, SciPy, scikit-learn, PyTorch · 8K+ LOC" },
      { name: "R", level: 5, note: "Bioconductor, Seurat, DESeq2, ggplot2" },
      { name: "SQL", level: 4, note: "PostgreSQL, MySQL · querying and design" },
      { name: "Java", level: 3, note: "Integration components" },
      { name: "JavaScript", level: 3, note: "D3.js, Node.js · visualization" },
      { name: "C++", level: 2, note: "Computational biology applications" },
      { name: "Linux/BASH/Shell", level: 5, note: "Pipeline scripting, HPC · 3+ years" },
    ],
  },
  {
    id: "immunology",
    label: "Immunology & Biology",
    color: "#C4785A",
    skills: [
      { name: "Tumor immune microenvironment", level: 5, note: "GBM, single-cell characterization" },
      { name: "Cancer immunology", level: 4, note: "Immune evasion, therapy response" },
      { name: "B-cell biology & differentiation", level: 4, note: "Pan-pediatric B-cell atlas" },
      { name: "Immune cell heterogeneity", level: 5, note: "Clustering, annotation, states" },
      { name: "Ligand-receptor signaling", level: 4, note: "Cell-cell communication (LIANA)" },
    ],
  },
  {
    id: "workflow",
    label: "Workflow & Reproducibility",
    color: "#7B8CDE",
    skills: [
      { name: "Nextflow", level: 5, note: "Primary workflow language · nf-core" },
      { name: "Snakemake", level: 4, note: "Reproducible pipelines" },
      { name: "nf-core", level: 4, note: "Community pipelines, standards" },
      { name: "Docker", level: 5, note: "Containerization · production at BI" },
      { name: "Singularity", level: 4, note: "HPC-compatible containers" },
      { name: "CI/CD pipelines", level: 4, note: "OpenShift, automated QA" },
      { name: "HPC/SLURM", level: 5, note: "Large-scale parallel computation" },
      { name: "OpenShift", level: 4, note: "Production deployment at Boehringer Ingelheim" },
      { name: "Git/GitHub/Bitbucket", level: 5, note: "200+ commits, 30+ PRs, Agile/Scrum" },
    ],
  },
  {
    id: "cloudml",
    label: "Cloud & Machine Learning",
    color: "#7868A8",
    skills: [
      { name: "AWS (S3, EC2)", level: 4, note: "Cloud pipelines, data storage" },
      { name: "GCP", level: 3, note: "Cloud compute and storage" },
      { name: "Microsoft Azure", level: 3, note: "Cloud platforms" },
      { name: "scikit-learn", level: 5, note: "Random Forest, XGBoost · ML models" },
      { name: "PyTorch", level: 4, note: "Neural networks · 89–92% accuracy" },
      { name: "pandas", level: 5, note: "Data manipulation, analysis" },
      { name: "Statistical modeling", level: 4, note: "Differential expression, survival" },
      { name: "QC & technical variability", level: 5, note: "Batch effects, normalization" },
    ],
  },
  {
    id: "webviz",
    label: "Web & Visualization",
    color: "#D4A0B8",
    skills: [
      { name: "Django", level: 3, note: "Web backends" },
      { name: "React", level: 3, note: "Front-end development" },
      { name: "RESTful APIs", level: 4, note: "API design and consumption" },
      { name: "D3.js", level: 4, note: "Interactive data visualization" },
      { name: "HTML/CSS", level: 4, note: "Web markup and styling" },
      { name: "Tableau", level: 3, note: "Business intelligence dashboards" },
      { name: "Publication-quality figures", level: 5, note: "ggplot2, matplotlib, design" },
      { name: "Laboratory performance dashboards", level: 4, note: "Client-facing reports" },
    ],
  },
  {
    id: "healthinformatics",
    label: "Health Informatics & Standards",
    color: "#4DB8A0",
    skills: [
      { name: "FHIR", level: 3, note: "Health data exchange standard" },
      { name: "HL7", level: 3, note: "Clinical messaging" },
      { name: "SNOMED-CT", level: 3, note: "Clinical terminology" },
      { name: "ICD-10", level: 3, note: "Diagnosis coding" },
      { name: "LOINC", level: 3, note: "Lab and clinical observations" },
      { name: "RxNorm", level: 3, note: "Drug nomenclature" },
      { name: "Athena/ATLAS", level: 3, note: "OHDSI ecosystem" },
      { name: "dbSNP, ClinVar, dbVar, dbGaP", level: 4, note: "Variant and phenotype resources" },
    ],
  },
  {
    id: "wetlab",
    label: "Wet Lab",
    color: "#6B8E6B",
    skills: [
      { name: "PCR", level: 3, note: "Amplification, validation" },
      { name: "RFLP", level: 3, note: "Restriction fragment analysis" },
      { name: "ELISA", level: 3, note: "Protein quantification" },
      { name: "Chromatography", level: 3, note: "Separation techniques" },
      { name: "Analytical techniques", level: 3, note: "Lab instrumentation" },
      { name: "SOP development & documentation", level: 4, note: "Symbiotech Pharmalab · compliance" },
    ],
  },
];
