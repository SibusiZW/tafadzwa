export type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  color: string;
  githubRepo: string
};

// Replace these starter entries with Tafadzwa's real projects and repository URLs.
export const projects: PortfolioProject[] = [
  {
    id: "portfolio",
    title: "Tafadzwa's Portfolio",
    category: "WEBSITE",
    description: "This portfolio website",
    color: "cream",
    githubRepo: "https://github.com/SibusiZW/tafadzwa"
  },

  {
    id: "st-patricks-facemash",
    title: "St Patrick's Facemash",
    category: "WEB APP",
    description: "Mark Zuckerberg's FaceMash but for St Patrick's High School in Gweru",
    color: "sky",
    githubRepo: "https://github.com/SibusiZW/st_patricks_facemash"
  },

  {
    id: "mix-mind",
    title: "MixMind",
    category: "WEB APP",
    description: "A startup idea generator for ready founders",
    color: "red",
    githubRepo: "https://github.com/SibusiZW/mix-mind"
  },

  {
    id: "focus-forge",
    title: "FocusForge",
    category: "WEB APP",
    description: "An AI app that helps challenged students study better",
    color: "cream",
    githubRepo: "https://github.com/SibusiZW/focus-forge"
  },

  {
    id: "brain-bloom",
    title: "BrainBloom",
    category: "AI AGENT",
    description: "An idea expansion agent",
    color: "sky",
    githubRepo: "https://github.com/SibusiZW/brain-bloom"
  },

  {
    id: "simple-stupid-github-agent",
    title: "Simple Stupid GitHub Agent",
    category: "AI AGENT",
    description: "A github agent which is stupid & simple",
    color: "red",
    githubRepo: "https://github.com/SibusiZW/simple-stupid-github-agent"
  },

  {
    id: "devils-advocate",
    title: "Devil's Advocate Agent",
    category: "AI AGENT",
    description: "An agent that opposes every idea and every plan and decision you make.",
    color: "cream",
    githubRepo: "https://github.com/SibusiZW/devils-advocate-agent"
  },

];
