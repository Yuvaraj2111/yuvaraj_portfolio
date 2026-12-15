import type { ExperienceItem } from "@/types";

/** Kept in sync with the resume (public/resume/Yuvaraj-T-Resume.pdf). Newest first. */
export const experience: ExperienceItem[] = [
  {
    company: "ICU Medical LLP",
    type: "Full-time · Hybrid",
    location: "Chennai, India",
    featured: true,
    products: [
      "Plum Duo Infusion Pump",
      "Plum Solo Infusion Pump",
      "Med Fusion 5000 Syringe Pump",
      "CADD Solis Infusion System",
      "LifeShield Infusion Safety Software",
    ],
    tags: ["Jenkins", "Python", "Ruby", "TestRail", "HDF5", "React", "FastAPI", "MongoDB"],
    roles: [
      {
        title: "Software Engineer",
        start: "Aug 2022",
        end: "Present",
        summary: "CI, test automation and engineering tools for infusion pump software.",
        highlights: [
          "Built and maintain Jenkins CI for medical infusion pump software, and own CI execution across Plum Duo and Plum Solo releases: formal, regression, patch and dry-run runs.",
          "Lead CI failure analysis with engineering and verification teams to keep release runs on schedule.",
          "Built and extended test frameworks and validation tools in Python and Ruby, integrated with TestRail and HDF5 data, including for LifeShield Infusion Safety Software.",
          "Built Inventora, a full-stack inventory system (React, FastAPI, MongoDB) for tracking medical devices.",
          "Took managerial responsibility for a medical visualization prototype integrating Zygote Body 3D anatomy.",
        ],
      },
    ],
  },
  {
    company: "NortonLifeLock",
    type: "Internship",
    location: "Chennai, India",
    tags: ["Monitoring automation", "Incident response"],
    roles: [
      {
        title: "Site Reliability Engineer (Intern)",
        start: "Jan 2022",
        end: "Jun 2022",
        highlights: [
          "Automated system monitoring for the Consumer Tech Ops team and supported performance optimization and incident response.",
        ],
      },
    ],
  },
  {
    company: "Encomece",
    type: "Internship",
    location: "India",
    tags: ["React.js"],
    roles: [
      {
        title: "Front-End Developer (Intern)",
        start: "Jul 2021",
        end: "Aug 2021",
        highlights: [
          "Built and optimized React.js components and new front-end features, improving UI responsiveness.",
        ],
      },
    ],
  },
];
