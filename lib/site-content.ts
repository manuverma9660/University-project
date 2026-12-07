export const departments = [
  { title: "Department of Clinical Embryology & ART", shortTitle: "Clinical Embryology & ART", href: "/academics/clinical-embryology-art/", programmes: ["B.Sc", "M.Sc", "PG Diploma", "PhD"], description: "The laboratory side of fertility treatment: eggs, sperm and embryos, from culture to freezing." },
  { title: "Department of Cancer Biology", shortTitle: "Cancer Biology", href: "/academics/cancer-biology/", programmes: ["B.Sc", "M.Sc", "PhD"], description: "How cancer starts, grows and spreads, studied in cells and genes at the laboratory bench." },
  { title: "Department of Stem Cell & Regenerative Medicine", shortTitle: "Stem Cell & Regenerative Medicine", href: "/academics/stem-cell-regenerative-medicine/", programmes: ["B.Sc", "M.Sc", "PhD"], description: "The cells the body uses to build and repair itself, taught as a research science." },
  { title: "Department of Nutrigenetics & Personalized Nutrition", shortTitle: "Nutrigenetics & Personalized Nutrition", href: "/academics/nutrigenetics-personalised-nutrition/", programmes: ["B.Sc", "M.Sc", "PG Diploma", "PhD"], description: "How small differences in our genes change the way our bodies use food." },
  { title: "Department of Molecular Medicine", shortTitle: "Molecular Medicine", href: "/academics/molecular-medicine/", programmes: ["B.Sc", "M.Sc", "PhD"], description: "Disease at the level of genes, proteins and cells, and how laboratories study it." },
  { title: "Department of Neuroscience", shortTitle: "Neuroscience", href: "/academics/neuroscience/", programmes: ["M.Sc", "PhD"], description: "The brain and nerves, from single nerve cells to memory and behaviour." },
];

export const programmeCategories = [
  { title: "Undergraduate", href: "/programmes/undergraduate/", levels: ["B.Sc", "B.Tech"] },
  { title: "Postgraduate", href: "/programmes/postgraduate/", levels: ["M.Sc"] },
  { title: "Diploma", href: "/programmes/diploma/", levels: ["PG Diploma"] },
  { title: "Doctoral (PhD)", href: "/programmes/doctoral/", levels: ["PhD"] },
  { title: "Certificate Programmes", href: "/programmes/certificate/", levels: [] },
  { title: "PG Diploma", href: "/programmes/pg-diploma/", levels: ["PG Diploma"] },
  { title: "Fellowship Programmes", href: "/programmes/fellowship/", levels: [] },
  { title: "Training Programmes", href: "/programmes/training/", levels: [] },
];

export const leadership = [
  {
    name: "Ms. Jyoti Garhewal",
    title: "Founder",
    badge: "Founder & Director",
    image: "https://www.translationalhealthscience.in/wp-content/uploads/2026/01/Untitled-design-1.png",
    href: "/about/founder-message/",
    credentials: ["Ph.D. in Nutrigenetics", "India’s First Nutrigenetics Program", "8+ Patents"],
    description: "Nutrition isn’t one-size-fits-all, your genes decide what works for you. With this belief, she co-founded ITHS in 2023 and launched India’s first academic degree in Nutrigenetics at Rayat Bahra University, Chandigarh.",
    quote: "We’re empowering the next generation to decode the relationship between genes, diet, and health for truly personalized care.",
  },
  {
    name: "Prof. Pulakes Purkait",
    title: "Director",
    badge: "Director",
    image: "/home/director.webp",
    href: "/about/director-message/",
    credentials: ["Ph.D. in Anthropology (Medical Genetics)", "Post Doc Fetal Programming", "15+ Patents", "30+ Publications"],
    description: "After 20+ years in reproductive medicine, one question stood out: why aren’t students learning what clinics actually need? That question became ITHS. The curriculum is built around real lab skills, students train at actual IVF clinics, not just classrooms.",
    quote: "Our students don’t just learn theory, they gain hands-on experience that makes them industry-ready from day one.",
  },
];

export const campuses: { title: string; href: string; partner: string; location: string; image: string; logo: string; status?: string }[] = [
  { title: "Bhopal", href: "/campuses/bhopal/", partner: "Scope Global Skills University", location: "Bhopal, Madhya Pradesh", image: "/images/campuses/bhopal.jpg", logo: "/home/partner-scope.png" },
  { title: "Shimla Hills (Waknaghat)", href: "/campuses/shimla-hills/", partner: "Bahra University", location: "Waknaghat, Himachal Pradesh", image: "/images/campuses/shimla-hills.jpg", logo: "/home/partner-bahra.png" },
  { title: "Hoshiarpur", href: "/campuses/hoshiarpur/", partner: "Rayat Bahra Professional University", location: "Hoshiarpur, Punjab", image: "/images/campuses/hoshiarpur.jpg", logo: "/home/partner-rbpu.png" },
  { title: "Mohali", href: "/campuses/mohali/", partner: "Rayat Bahra University", location: "Mohali, Punjab", image: "/images/campuses/chandigarh-mohali.jpg", logo: "/home/partner-rbu.png" },
  { title: "Vaishali", href: "/campuses/vaishali/", partner: "Dr. C.V. Raman University", location: "Vaishali, Bihar", image: "/home/campus-cvru.jpg", logo: "/home/partner-cvru.jpg" },
  { title: "Hazaribagh", href: "/campuses/hazaribagh/", partner: "AISECT University", location: "Hazaribagh, Jharkhand", image: "/home/campus-aisect.webp", logo: "/home/partner-aisect.jpg" },
];

export const universityPartners = [
  { name: "Scope Global Skills University", city: "Bhopal, Madhya Pradesh", logo: "https://www.translationalhealthscience.in/wp-content/uploads/2026/03/4.png" },
  { name: "Bahra University", city: "Waknaghat, Solan district, Himachal Pradesh", logo: "https://www.translationalhealthscience.in/wp-content/uploads/2026/03/2.png" },
  { name: "Rayat Bahra Professional University", city: "Hoshiarpur, Punjab", logo: "https://www.translationalhealthscience.in/wp-content/uploads/2026/03/3.png" },
  { name: "Rayat Bahra University", city: "Mohali, Punjab", logo: "https://www.translationalhealthscience.in/wp-content/uploads/2026/03/1.png" },
  { name: "Dr. C.V. Raman University", city: "Vaishali, Bihar", logo: "/home/partner-cvru.jpg" },
  { name: "AISECT University", city: "Hazaribagh, Jharkhand", logo: "/home/partner-aisect.jpg" },
];
