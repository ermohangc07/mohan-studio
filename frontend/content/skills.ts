/**
 * Skills grouped by evidence instead of percentage bars
 * (docs/PROJECT_REQUIREMENTS.md §3.1, rule 3).
 */
export type SkillGroup = {
  title: string;
  evidence: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Used in projects",
    evidence: "Shipped in the final year and minor projects",
    items: ["Python", "Django", "REST APIs", "Machine Learning", "Bootstrap", "HTML", "CSS"],
  },
  {
    title: "Trained in",
    evidence: "Courses and day-to-day tools",
    items: [
      "JavaScript",
      "React",
      "C",
      "C++",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Data visualisation",
      "MySQL",
      "Streamlit",
      "Git and GitHub",
      "Photography",
      "Videography",
    ],
  },
  {
    title: "Learning now",
    evidence: "Working towards a career in networking",
    items: [
      "OSI and TCP/IP models",
      "IP addressing",
      "Routing basics",
      "Switching basics",
    ],
  },
];
