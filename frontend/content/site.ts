/**
 * Site-wide facts. Every value here comes from Mohan's resume
 * (docs/PROJECT_REQUIREMENTS.md §3). Do not add claims that are not there.
 */
export const site = {
  name: "Mohan G.C.",
  url: "https://mohangc.com.np",
  role: "Computer Engineer",
  location: "Kathmandu, Nepal",
  email: "gcmohan405@gmail.com",
  github: {
    handle: "ermohangc07",
    url: "https://github.com/ermohangc07",
  },
  description:
    "Portfolio of Mohan G.C., a Computer Engineering student from Kathmandu, Nepal (course completed, results awaited): Python and Django projects, coding and robotics teaching, and photography.",
  languages: ["English (fluent)", "Nepali (fluent)", "Hindi (basic)"],
  /**
   * Path of a portrait photo in public/, for example "/images/portrait.jpg".
   * While it is undefined the hero shows a monogram in a viewfinder instead.
   */
  portrait: undefined as string | undefined,
} as const;
