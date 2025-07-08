import { client } from './client';

export const getServices = async () => {
  const data = await client.get({
    endpoint: 'services',
    queries: { limit: 100 },});
  return data.contents;
};

export const getPartners = async () => {
  const data = await client.get({
    endpoint: 'partners',});
  return data.contents;
};

export const getServiceDetailSlugs = async () => {
  const data = await client.get({
    endpoint: 'servicedetail',
    queries: { fields: 'slug', limit: 100 },
  });
  return data.contents;
};

export const getServiceDetail = async (slug: string) => {
  const data = await client.get({
    endpoint: 'servicedetail',
    queries: {
      filters: `slug[equals]${slug}`,
    },
  });
  return data.contents[0];
};