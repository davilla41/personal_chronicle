// Edit this list: each object becomes a card on the home page.
// `url` is optional. Without it the card is plain text (useful for NDA-protected work).
export const projects = [
  {
    title: 'Global Data Catalog & MDM for the United Nations',
    description:
      'Contributed to a global data catalog and Master Data Management (MDM) platform for the United Nations, indexing and governing data assets across international missions worldwide.',
    stack: ['Python', 'Azure Purview', 'Informatica Cloud', 'CKAN', 'Azure Functions'],
  },
  {
    title: 'Enterprise RAG Pipeline for AI Knowledge Retrieval',
    description:
      'Maintained a production RAG pipeline processing complex legal and operational documents, powering an AI chatbot for business consultants to query internal processes.',
    stack: ['Python', 'Luigi', 'Azure AI Search'],
  },
  {
    title: 'ELT pipeline with dbt + Snowflake',
    description: 'Layered modeling (staging, intermediate, marts), tests and auto-generated docs.',
    stack: ['dbt', 'Snowflake', 'SQL'],
    url: 'https://github.com/davilla41',
  },
  {
    title: 'Large-scale processing with PySpark',
    description: 'Databricks jobs that transform large volumes of data with controlled costs.',
    stack: ['PySpark', 'Databricks'],
  },
  {
    title: 'Environmental Monitoring & Regulatory Reporting Pipeline',
    description:
      "Built an automated end-to-end data pipeline to ingest, clean, and analyze on-site river lab samples during Colombia's largest dam contingency, delivering reliable compliance reports to environmental authorities.",
    stack: ['Python', 'Google BigQuery', 'Tableau'],
  },
  {
    title: 'Automated Multi-Vendor Invoice Ingestion & CRM Pipeline',
    description:
      'Built a deterministic Python and RPA pipeline to extract, normalize, and tabulate unstructured data from multi-vendor PDF invoices into a relational database powering downstream CRM and cost-accounting systems.',
    stack: ['Python', 'RPA', 'PDF Parsing', 'SQL'],
  },
  {
    title: 'Open-Source MSAL Authentication Plugin for CKAN',
    description:
      'Adapted and published an open-source CKAN extension enabling modern Microsoft Authentication Library (MSAL) enterprise authentication for data portals, solving a critical compatibility gap for the community.',
    stack: ['Python', 'CKAN', 'MSAL', 'OAuth 2.0'],
    url: 'https://github.com/davilla41/un-ckan-msal',
  },
  {
    title: 'Reporting automation',
    description: 'Python orchestration that builds and distributes reports with zero manual work.',
    stack: ['Python', 'PostgreSQL', 'Tableau'],
  },
];