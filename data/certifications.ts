export type Certification = { id: string; title: string; issuer: string; file?: string; preview?: string };

// Add public/certificates/<id>.jpg (or .png, .webp, .pdf) to show the certificate itself.
export const certifications: Certification[] = [
  {
    "id": "01-neural-networks-deep-learning",
    "title": "Neural Networks & Deep Learning",
    "issuer": "DeepLearning.AI"
  },
  {
    "id": "02-mlops-analytics",
    "title": "MLOps Analytics",
    "issuer": "Analytics Vidhya"
  },
  {
    "id": "03-deep-learning",
    "title": "Deep Learning",
    "issuer": "IIT Ropar NPTEL"
  },
  {
    "id": "04-introduction-to-modern-ai",
    "title": "Introduction to Modern AI",
    "issuer": "Cisco"
  },
  {
    "id": "05-introduction-to-data-science",
    "title": "Introduction to Data Science",
    "issuer": "Cisco"
  },
  {
    "id": "06-introduction-to-machine-learning",
    "title": "Introduction to Machine Learning",
    "issuer": "NPTEL"
  },
  {
    "id": "07-apply-ai-analyze-customer-reviews",
    "title": "Apply AI Analyze Customer Reviews",
    "issuer": "Cisco"
  },
  {
    "id": "08-red-hat-system-administration-rh124-rh134",
    "title": "Red Hat System Administration RH124 RH134",
    "issuer": "Red Hat"
  },
  {
    "id": "09-ccna",
    "title": "CCNA",
    "issuer": "Cisco"
  },
  {
    "id": "10-sql-basic",
    "title": "SQL Basic",
    "issuer": "HackerRank"
  },
  {
    "id": "11-database-programming-with-sql",
    "title": "Database Programming with SQL",
    "issuer": "Oracle Academy"
  },
  {
    "id": "12-database-programming-with-pl-sql",
    "title": "Database Programming with PL SQL",
    "issuer": "Oracle Academy"
  },
  {
    "id": "13-database-design",
    "title": "Database Design",
    "issuer": "Oracle Academy"
  },
  {
    "id": "14-agile-with-atlassian-jira",
    "title": "Agile with Atlassian Jira",
    "issuer": "Coursera"
  },
  {
    "id": "15-agile-software-development",
    "title": "Agile Software Development",
    "issuer": "Coursera"
  },
  {
    "id": "16-python-essentials-1-and-2",
    "title": "Python Essentials 1 and 2",
    "issuer": "Cisco"
  }
];
