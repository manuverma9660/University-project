export const siteConfig = {
  name: "Institute of Translational Health Science",
  shortName: "ITHS",
  descriptor: "Translational Health Sciences",
  tagline: "Learn. Discover. Transform.",
  admissionsCycle: "2026–27",
  admissionsPhone: "+91 76966 14978",
  admissionsEmail: "admission.iths@gmail.com",
} as const;

export const admissionsGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.admissionsEmail)}`;
