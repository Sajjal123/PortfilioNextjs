export const seoConfig = {
  siteName: "Fidsor",
  description: "Showcasing premium projects and categories",
  baseUrl: "https://www.fidsor.com",
  twitterHandle: "@fidsor",
  defaultImage: "/og-image.jpg",
  categories: {
    web: "Web Development",
    branding: "Brand Identity Design",
    "ui-ux": "UI/UX Design",
  },
};

export function generateMetaDescription(category: string, title: string): string {
  return `${title} - ${seoConfig.categories[category as keyof typeof seoConfig.categories] || category} by Fidsor`;
}
