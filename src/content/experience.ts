export type Role = {
  role: string;
  company: string;
  period: string;
  place: string;
  points: string[];
  tags: string;
};

export const roles: Role[] = [
  {
    role: "iOS App Developer (incoming)",
    company: "Apple Developer Academy @ BINUS Bali",
    period: "2027",
    place: "Bali",
    points: [
      "Accepted into a highly selective program focused on iOS app development, design thinking, and entrepreneurship.",
    ],
    tags: "Swift, SwiftUI, iOS Development",
  },
  {
    role: "Full-Stack Developer",
    company: "Lexon Indonesia",
    period: "Aug 2026 to present",
    place: "Remote",
    points: [
      "Independently plan and build full-stack features end to end, from requirements to deployment, for Lexon’s legal case data platform.",
    ],
    tags: "Next.js, Node.js, PostgreSQL",
  },
  {
    role: "Project Manager & Backend Developer",
    company: "CoreWorks Studio",
    period: "Jan 2026 to present",
    place: "Yogyakarta, remote",
    points: [
      "Led end-to-end custom software projects, bridging client requirements with technical execution for B2B applications.",
      "Optimized backend logic and database queries, reducing system response times by 40% across 5+ custom B2B applications.",
    ],
    tags: "Laravel, Flutter, Vue.js, GIS, MySQL, Notion",
  },
  {
    role: "Backend Developer",
    company: "CoreWorks Studio",
    period: "Jun to Dec 2025",
    place: "Yogyakarta, remote",
    points: [
      "Modernized internal operations by migrating company systems to a robust Laravel and Tailwind architecture.",
    ],
    tags: "Laravel, Tailwind CSS, MySQL, Next.js, Node.js, Flutter",
  },
  {
    role: "Backend & Mobile Programmer",
    company: "JMC Indonesia",
    period: "Apr 2024 to Apr 2025",
    place: "Yogyakarta",
    points: [
      "Built E-Gov, GIS, and E-Data web applications for local governments and private companies.",
      "Built and maintained 2 to 3 web applications per month with the team.",
    ],
    tags: "Laravel, Yii2, Flutter, Vue.js, GIS, MySQL",
  },
  {
    role: "React Developer",
    company: "Indosat Ooredoo Hutchison Digital Camp",
    period: "Sep 2023 to Jan 2024",
    place: "Remote",
    points: ["Built 3 React web applications, focusing on responsive interfaces and efficient state management."],
    tags: "React, JavaScript, Tailwind CSS",
  },
  {
    role: "Cloud Computing Cohort",
    company: "Bangkit Academy by Google, GoTo, Traveloka",
    period: "Aug 2023 to Jan 2024",
    place: "Bandung, remote",
    points: [
      "Led a team of 6 across Machine Learning, Cloud Computing, and Android for the capstone app, CalorEase.",
      "Built its REST APIs with Express and Node.js, and deployed them on Google Cloud Platform.",
    ],
    tags: "Node.js, Express.js, GCP, Firebase, Cloud Run",
  },
];
