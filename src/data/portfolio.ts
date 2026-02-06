
export interface Section {
  id: string;
  component: string;
  title?: string;
  content?: string;
  theme?: "light" | "dark" | "brand";
}

export interface PortfolioItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  categorySlug: string;
  sections: Section[];
  image?: string;
}

export const portfolioItems: PortfolioItem[] = [
 {
    id: 1,
    title: "Investment & Trade Court (ITC)",
    slug: "itc",
    category: "Web",
    categorySlug: "web",
    image: "/portfolio/itccoverimage.webp",  // ✅ ADD THIS
    sections: [
      { id: "banner", component: "banner" },
      { id: "about", component: "about" },
       { id: "problemsolution", component: "problemsolution" },
      { id: "features", component: "features" },
      { id: "processflow", component: "processflow" },
      { id: "result", component: "result" },
      { id: "responsive", component: "responsive" },
      { id: "dreamproject", component: "dreamproject" },
    ],
  },
   {
    id: 2,
    title: "Tryghelaf",
    slug: "tryghelaf",
    category: "Web",
    categorySlug: "web",
    image:  "/portfolio/tryghelafbannerlogin.webp",  // ✅ ADD THIS
    sections: [
      { id: "banner", component: "tryghelafbanner" },
      { id: "about", component: "tryghelafabout" },
      { id: "problem", component: "tryghelafproblem" },
      { id: "solution", component: "tryghelafsolution" },
      { id: "features", component: "tryghelaffeatures" },
      { id: "processflow", component: "tryghelafprocessflow" },
      { id: "result", component: "tryghelafresult" },
      { id: "responsive", component: "tryghelafresponsive" },
      { id: "dreamproject", component: "tryghelafdreamproject" },
    ],
  },
  {
    id: 3,
    title: "Kitchen Design",
    slug: "kitchen-design",
    category: "Web",
    categorySlug: "web",
    image:  "/portfolio/tryghelafbannerlogin.webp",  // ✅ ADD THIS
    sections: [
      { id: "banner", component: "kdbanner" },
      // { id: "about", component: "tryghelafabout" },
      { id: "problem", component: "kdproblem" },
      // { id: "solution", component: "tryghelafsolution" },
      { id: "features", component: "kdfeatures" },
      { id: "processflow", component: "kdprocessflow" },
      // { id: "result", component: "tryghelafresult" },
      // { id: "responsive", component: "tryghelafresponsive" },
      // { id: "dreamproject", component: "tryghelafdreamproject" },
    ],
  },
 
];


 // {
  //   id: 2,
  //   title: "SaaS Dashboard Application",
  //   slug: "saas-dashboard",
  //   category: "Web",
  //   categorySlug: "web",
  //   sections: [
  //     { id: "banner", component: "SaasBannerSection" },
  //     { id: "about", component: "AboutSaas" },
  //     { id: "features", component: "FeatureSaasSection" },
  //   ],
  // },