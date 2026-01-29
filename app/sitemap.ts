import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://YOURDOMAIN.com";

  return [
    { url: `${baseUrl}/`, lastModified: new Date() },
    { url: `${baseUrl}/blog`, lastModified: new Date() },
    { url: `${baseUrl}/blog/how-to-calculate-gpa`, lastModified: new Date() },
    { url: `${baseUrl}/blog/how-to-study-effectively-for-exams`, lastModified: new Date() },
    { url: `${baseUrl}/tools`, lastModified: new Date() },
    { url: `${baseUrl}/tools/gpa-calculator`, lastModified: new Date() },
  ];
}
