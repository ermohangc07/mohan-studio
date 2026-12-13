/** One row of the timeline on the Home and About pages. */
export type TimelineItem = {
  when: string;
  title: string;
  place: string;
  kind: "Work" | "Education" | "Training";
  details?: string[];
};

/** Source: resume, "Experience", "Education" and "Training" sections. */
export const timeline: TimelineItem[] = [
  {
    when: "Ongoing",
    title: "Part-Time Coding and Robotics Instructor",
    place: "Bright Future SS/College, Kathmandu",
    kind: "Work",
    details: [
      "Teach Python programming and robotics to Grade 8 and 9 students through project-based lessons.",
      "Guide students in hands-on coding, debugging and problem-solving.",
    ],
  },
  {
    when: "2020 – now",
    title: "Bachelor of Engineering in Computer Engineering",
    place: "National College of Engineering (IOE), Talchikhel",
    kind: "Education",
    details: ["Course completed, result awaited."],
  },
  {
    when: "Aug 2023",
    title: "Full Stack Web Development (Python Django and React)",
    place: "Sipalaya Infotech",
    kind: "Training",
  },
  {
    when: "2 months",
    title: "Data Science and Machine Learning",
    place: "Deerwalk Training Center",
    kind: "Training",
  },
  {
    when: "1 month",
    title: "Photography and Videography",
    place: "Idea Media Training Nepal",
    kind: "Training",
  },
];
