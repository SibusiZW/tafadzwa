export type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  color: string;
};

// Replace these starter entries with Tafadzwa's real projects and repository URLs.
export const projects: PortfolioProject[] = [
  {
    id: "project-one",
    title: "Project title goes here",
    category: "WEBSITE",
    description: "Add a short description of the project, what it does, and the role you played.",
    color: "cream",
  },
  {
    id: "project-two",
    title: "Project title goes here",
    category: "AI AGENT",
    description: "Add a short description of the project, what it does, and the role you played.",
    color: "sky",
  },
  {
    id: "project-three",
    title: "Project title goes here",
    category: "WEB APP",
    description: "Add a short description of the project, what it does, and the role you played.",
    color: "red",
  },
];
