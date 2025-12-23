export interface Assessment {
  id: string;
  title: string;
  status: "Active" | "Archived";
  candidateCount: number;
}

export interface Candidate {
  id: string;
  assessmentId: string;
  name: string;
  email: string;
  status: "Passed" | "Failed" | "Pending";
  score: number;
}

export interface CompanySettings {
  companyName: string;
  billingPlan: "Pro" | "Enterprise" | "Starter";
  nextBillingDate: string;
}

export const assessments: Assessment[] = [
  {
    id: "1",
    title: "React Senior Dev Assessment",
    status: "Active",
    candidateCount: 12,
  },
  {
    id: "2",
    title: "Python Data Science",
    status: "Active",
    candidateCount: 8,
  },
  {
    id: "3",
    title: "Legacy Java Systems",
    status: "Archived",
    candidateCount: 45,
  },
];

export const candidates: Candidate[] = [
  {
    id: "101",
    assessmentId: "1",
    name: "Alice Johnson",
    email: "alice.j@example.com",
    status: "Passed",
    score: 92,
  },
  {
    id: "102",
    assessmentId: "1",
    name: "Bob Smith",
    email: "bob.smith@test.com",
    status: "Pending",
    score: 0,
  },
  {
    id: "103",
    assessmentId: "2",
    name: "Charlie Davis",
    email: "charlie.d@data.org",
    status: "Failed",
    score: 45,
  },
  {
    id: "104",
    assessmentId: "2",
    name: "Diana Prince",
    email: "diana@themyscira.net",
    status: "Passed",
    score: 98,
  },
];

export const companySettings: CompanySettings = {
  companyName: "Acme Corp",
  billingPlan: "Pro",
  nextBillingDate: "2025-01-15",
};

export const appDocumentation = `
# Platform Documentation

**Billing:**
To update your billing plan or view invoices, navigate to the Billing Page.
Current Plan: ${companySettings.billingPlan}
Next Billing Date: ${companySettings.nextBillingDate}

**Assessments:**
You can view all active and archived assessments on the Assessments page.
To archive an assessment, please contact support.
- React Senior Dev Assessment
- Python Data Science

**Candidates:**
Click on an assessment to view its candidates.
You can view detailed profiles and send emails to candidates from their profile page.
`;

export const getAssessmentById = (id: string) =>
  assessments.find((a) => a.id === id);
export const getPropertiestForAssessment = (id: string) =>
  candidates.filter((c) => c.assessmentId === id);
export const getCandidateById = (id: string) =>
  candidates.find((c) => c.id === id);
