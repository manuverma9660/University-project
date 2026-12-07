export const siteConfig = {
  name: "Institute of Translational Health Science",
  shortName: "ITHS",
  descriptor: "Translational Health Sciences",
  tagline: "Learn. Discover. Transform.",
  admissionsCycle: "2027-28",
  admissionsPhone: "+91 76966 14978",
  admissionsEmail: "admissions@ithsedu.in",
} as const;

export const admissionsGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.admissionsEmail)}`;
