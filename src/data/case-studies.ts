/**
 * Case study PLACEHOLDERS. No real clients, results, or statistics live here.
 * Replace every bracketed token once a client has approved publication.
 */

export const CASE_STUDY_TYPES = ["web", "app"] as const;
export type CaseStudyType = (typeof CASE_STUDY_TYPES)[number];
export type CaseStudyFilter = "all" | CaseStudyType;

export const CASE_STUDY_FILTERS = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "app", label: "App" },
] as const satisfies readonly { value: CaseStudyFilter; label: string }[];

export const caseStudies = [
  {
    id: "cs-01",
    type: "web",
    client: "[CLIENT NAME]",
    title: "[PROJECT TITLE]",
    summary: "[ONE-LINE DESCRIPTION OF THE PROBLEM AND WHAT WE BUILT]",
    practice: "Cloud Platform Engineering",
    outcome: "[OUTCOME - add only after client approval]",
  },
  {
    id: "cs-02",
    type: "app",
    client: "[CLIENT NAME]",
    title: "[PROJECT TITLE]",
    summary: "[ONE-LINE DESCRIPTION OF THE PROBLEM AND WHAT WE BUILT]",
    practice: "Custom Software",
    outcome: "[OUTCOME - add only after client approval]",
  },
  {
    id: "cs-03",
    type: "web",
    client: "[CLIENT NAME]",
    title: "[PROJECT TITLE]",
    summary: "[ONE-LINE DESCRIPTION OF THE PROBLEM AND WHAT WE BUILT]",
    practice: "AI & Machine Learning",
    outcome: "[OUTCOME - add only after client approval]",
  },
  {
    id: "cs-04",
    type: "app",
    client: "[CLIENT NAME]",
    title: "[PROJECT TITLE]",
    summary: "[ONE-LINE DESCRIPTION OF THE PROBLEM AND WHAT WE BUILT]",
    practice: "Cybersecurity",
    outcome: "[OUTCOME - add only after client approval]",
  },
  {
    id: "cs-05",
    type: "web",
    client: "[CLIENT NAME]",
    title: "[PROJECT TITLE]",
    summary: "[ONE-LINE DESCRIPTION OF THE PROBLEM AND WHAT WE BUILT]",
    practice: "Custom Software",
    outcome: "[OUTCOME - add only after client approval]",
  },
  {
    id: "cs-06",
    type: "app",
    client: "[CLIENT NAME]",
    title: "[PROJECT TITLE]",
    summary: "[ONE-LINE DESCRIPTION OF THE PROBLEM AND WHAT WE BUILT]",
    practice: "AI & Machine Learning",
    outcome: "[OUTCOME - add only after client approval]",
  },
] as const satisfies readonly {
  id: string;
  type: CaseStudyType;
  client: string;
  title: string;
  summary: string;
  practice: string;
  outcome: string;
}[];

/** Anything other than a known type falls back to "all", so bad URLs never break the page. */
export function parseCaseStudyFilter(value: string | string[] | undefined): CaseStudyFilter {
  const v = Array.isArray(value) ? value[0] : value;
  return CASE_STUDY_TYPES.find((t) => t === v) ?? "all";
}

export const getCaseStudy = (id: string) => caseStudies.find((c) => c.id === id);
