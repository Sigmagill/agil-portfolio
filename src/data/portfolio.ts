// Edit personal information and content in this file.
export const profile = {
  name: "M. Agil Asshofi",
  brand: "AGIL",
  headline: ["Creative", "Developer"],
  role: "Informatics Student",
  university: "University of Jember",
  location: "Jember, Indonesia",
  summary:
    "Building digital solutions, exploring technology, and turning ideas into meaningful impact.",
  // Temporary search link. Replace it with the URL of your actual profile.
  linkedin:
    "https://www.linkedin.com/search/results/people/?keywords=M.%20Agil%20Asshofi",
};

export const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Education", id: "education" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Organizations", id: "organizations" },
  { label: "Certificates", id: "certificates" },
  { label: "Contact", id: "contact" },
];

export const marqueeItems = [
  "Development",
  "Leadership",
  "Technology",
  "Innovation",
  "Social Impact",
];

export const bio = [
  "Halo, saya Agil, mahasiswa Informatika di Universitas Jember, Jawa Timur, Indonesia.",
  "Saya memiliki ketertarikan pada bidang teknologi, khususnya Software Development, Artificial Intelligence, Machine Learning, dan Data Science. Saya senang mengeksplorasi pengembangan aplikasi berbasis web dan mobile, pengolahan data, serta penerapan teknologi untuk menyelesaikan berbagai permasalahan nyata.",
  "Di luar bidang teknologi, saya juga tertarik mempelajari finansial, ekonomi, investasi, dan pengembangan bisnis. Saya aktif dalam organisasi mahasiswa dan berbagai kegiatan yang memberikan saya pengalaman dalam manajemen dan kolaborasi.",
];

export interface Project {
  id: string;
  title: string;
  filter: string;
  category: string;
  artwork: "sport" | "fruit" | "net" | "milk" | "route";
  description: string;
  details: string;
  url?: string;
  linkLabel?: string;
  image?: string; // Optional real project screenshot, e.g. /assets/fus.webp.
}
export const projects: Project[] = [
  {
    id: "fus",
    title: "Find Ur Sport",
    category: "Mobile app",
    artwork: "sport",
    image: "/project/fus.jpeg",
    filter: "Mobile",
    description:
      "A Flutter app for finding sports activities. I worked on the sign-in flow and how people move through the app.",
    details:
      "Supabase handles authentication. Riverpod keeps track of the signed-in user, and GoRouter uses that state to decide which screen to show.",
  },
  {
    id: "strawberry",
    title: "Strawberry Ripeness",
    category: "Computer vision",
    artwork: "fruit",
    image: "/project/strawbery.jpeg",
    filter: "AI & Vision",
    description:
      "A team project that uses fruit color to distinguish unripe, semi-ripe and fully ripe strawberries.",
    details:
      "We used OpenCV to convert photos into HSV color data. Histograms summarize the colors in each image, and a support vector machine predicts the ripeness level.",
    // url: "https://github.com/DaffaGastia/PCD-Klasifikasi-Kematangan-Stroberi",
    linkLabel: "Team repository on GitHub",
  },
  {
    id: "netbill",
    title: "NETBILL",
    category: "Web app · In development",
    artwork: "net",
    image:"/project/netbil.jpeg",
    filter: "Web",
    description:
      "A billing tool I’m designing for a local internet provider. The goal is to keep customer records and payments together.",
    details:
      "My first step is mapping customer records from MikroTik to the billing database. An import would save the admin team from entering each subscriber’s information twice.",
  },
  {
    id: "sleepymilk",
    title: "SleepyMilk",
    filter: "Web",
    artwork: "milk",
    image: "/project/sleepymilk.jpeg",
    category: "Web · Landing page",
    description: "A product landing page built with React and Vite.",
    
    details:
      "I used this project to explore how typography, product imagery and spacing can guide visitors through a single page.",
  },
  {
    id: "saferoute",
    title: "SafeRoute",
    filter: "Mobile",
    artwork: "route",
    image:"/project/safe.jpeg",
    category: "Mobile · Concept",
    description:
      "A navigation concept for people who want to consider personal safety when choosing a route.",
    details:
      "The proposal combines a route comparison, a risk map and trusted contacts. My part of the pitch covered financial projections and product validation.",
  },
];

export const experiences = [
  {
    category: "Student leadership",
    title: "Badan Eksekutif Mahasiswa Fasilkom UNEJ", 
    title2: "BEM Fasilkom UNEJ",
    role: "Kepala Divisi Rumah Tangga",
    description:
      "",
  },
  {
    category: "Community work · 2026",
    title: "Jagatara",
    role: "Wakil Ketua · Rowokangkung, Lumajang",
    description:
      "",
  },
];

export const impact = [
  { label: "" },
  { label: "" },
  { label: "" },
];

export const education = [
  {
    institution: "University of Jember",
    years: "2024 – Present",
    degree: "S1 Informatika",
    faculty: "Fakultas Ilmu Komputer",
    topics: [],
  },
  {
    institution: "SMK Darul Muqommah",
    years: "2021 – 2024",
    degree: "Teknik Komputer dan Jaringan",
    faculty: "",
    topics: [],
  },
];

export interface Certificate {
  title: string;
  image?: string;
  url: string;
}
export const certificates: Certificate[] = [
  { title: 'PPK Ormawa', url: '/certificates/slide-1.jpg' },
  { title: 'Friendship Competition', url: '/certificates/slide-2.jpg' },
  { title: 'PKM Center', url: '/certificates/slide-3.jpg' },
  { title: 'BEM Fasilkom UNEJ', url: '/certificates/slide-4.jpg' },
  { title: 'Finalis Bussines Plan', url: '/certificates/slide-5.jpg' },
  { title: 'Pelatihan LKMM-TD', url: '/certificates/slide-6.jpg' },
  { title: 'Sekolah Pasar Modal', url: '/certificates/slide-7.jpg' },
];

export const contact = { email: "", github: "https://github.com/Sigmagill" };

export const skillTracks = [
  {
    title: "Programming",
    tools: [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "Flutter",
      "Dart",
      "Python",
      "OpenCV",
      "Supabase",
      "Rust",
    ],
  },
  {
    title: "Creative & professional",
    tools: [
      "Figma",
      "UI/UX Design",
      "Video Editing",
      "Graphic Design",
      "Presentation",
      "Leadership",
      "Project Management",
    ],
  },
  {
    title: "Business & Finance",
    tools: [
      "Business Model Canvas",
      "Market Research",
      "Financial Projections",
      "NPV & IRR",
      "ROI",
      "Pitch Decks",
      "Supply Chain Analysis",
      "Cost Analysis",
    ],
  },
];

export const showCertificates = true;
export const activeNavigation = navigation.filter(
  (item) => item.id !== "certificates" || showCertificates,
);
export const projectStacks: Record<string, string[]> = {
  fus: ["Flutter", "Supabase", "Riverpod", "GoRouter"],
  strawberry: ["Python", "OpenCV", "HSV", "SVM"],
  netbill: ["MikroTik", "Database"],
  sleepymilk: ["React", "Vite"],
  saferoute: [],
};
export const projectRoles: Record<string, string> = {
  fus: "Sign-in flow and app navigation",
  sleepymilk: "Landing page design and development",
  saferoute: "Financial projections and product validation",
  netbill: "Customer data mapping and billing tool design",
  strawberry: "Team project; individual responsibilities not specified.",
};
