import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: 'https://www.utktech.shop',
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://www.utktech.shop/terms-and-conditions',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.utktech.shop/privacy-policy',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];
}
