// Person schema data for Skyphr's people. Varun Patel is the only founder (Organization `founder`, Person node on the
// About page). Bhavini Patel is an employee and blog author only: never list her as a founder or co-CEO.
// Blog post author nodes are rebuilt from these objects (matched by name), so a role typed differently in the CMS
// JSON-LD can't contradict them.

export const FOUNDER_PERSON_DATA = {
  name: "Varun Patel",
  jobTitle: "Founder & CEO",
  description:
    "Varun Patel is the founder and CEO of Skyphr, an AI, SaaS and custom software development company based in Ahmedabad, India. Before starting Skyphr, he spent 4 years as a Full Stack MERN Developer at MindInventory, building web applications for clients across industries. Today he leads Skyphr's work in UI/UX design, web and SaaS development, and AI agents and integrations, and he's the creator of SkyLens, a website audit tool.",
  image: "/varun-patel.webp",
  homeLocation: "Ahmedabad, India",
  knowsAbout: ["Full stack development", "MERN stack", "SaaS product development", "AI agents", "UI/UX design"],
  // Personal Medium profile: left empty until the real URL is confirmed; added to sameAs only when set
  mediumUrl: "",
  sameAs: [
    "https://www.linkedin.com/in/varun-patel-aa465828b/",
    "https://www.upwork.com/freelancers/~01d6fa20dc9b2bf7bc",
    "https://github.com/VarunPatel-07",
    "https://x.com/patel_varun_07",
  ],
};

export const BUSINESS_DEVELOPMENT_PERSON_DATA = {
  name: "Bhavini Patel",
  jobTitle: "Business Development Executive",
  // No confirmed public profiles yet; add verified URLs (LinkedIn, Medium) here when available
  sameAs: [] as string[],
};
