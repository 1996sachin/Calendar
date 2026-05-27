import { Router } from 'express';
import slugify from 'slugify';
import { banners, blogPosts, holidays, radioStations, rashifalEntries, signs } from '../services/sampleData.js';

export const adminRouter = Router();

const collections = {
  blog: blogPosts,
  holidays,
  radio: radioStations,
  rashifal: rashifalEntries,
  banners
};

adminRouter.get('/dashboard', (_req, res) => {
  res.json({
    counts: {
      blogPosts: blogPosts.length,
      holidays: holidays.length,
      radioStations: radioStations.length,
      rashifalSigns: signs.length,
      banners: banners.length
    },
    jobs: ['forex', 'gold/silver', 'rashifal', 'weather cache']
  });
});

adminRouter.get('/:resource', (req, res) => {
  const collection = collections[req.params.resource];
  if (!collection) return res.status(404).json({ message: 'Unknown admin resource' });
  return res.json(collection);
});

adminRouter.post('/:resource', (req, res) => {
  const collection = collections[req.params.resource];
  if (!collection) return res.status(404).json({ message: 'Unknown admin resource' });
  const item = normalizeResource(req.params.resource, req.body, nextId(collection));
  collection.unshift(item);
  return res.status(201).json(item);
});

adminRouter.put('/:resource/:id', (req, res) => {
  const collection = collections[req.params.resource];
  if (!collection) return res.status(404).json({ message: 'Unknown admin resource' });
  const index = collection.findIndex((item) => Number(item.id) === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Item not found' });
  collection[index] = { ...collection[index], ...normalizeResource(req.params.resource, req.body, collection[index].id) };
  return res.json(collection[index]);
});

adminRouter.delete('/:resource/:id', (req, res) => {
  const collection = collections[req.params.resource];
  if (!collection) return res.status(404).json({ message: 'Unknown admin resource' });
  const index = collection.findIndex((item) => Number(item.id) === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Item not found' });
  const [deleted] = collection.splice(index, 1);
  return res.json(deleted);
});

function nextId(collection) {
  return Math.max(0, ...collection.map((item) => Number(item.id) || 0)) + 1;
}

function normalizeResource(resource, body, id) {
  if (resource === 'blog') {
    const title = body.title || 'Untitled post';
    return { ...body, id, title, slug: slugify(body.slug || title, { lower: true, strict: true }) };
  }
  if (resource === 'holidays') {
    return { id, title: body.title || 'Untitled holiday', type: body.type || 'public', bsDate: body.bsDate, adDate: body.adDate, public: Boolean(body.public) };
  }
  if (resource === 'radio') {
    return { id, name: body.name || 'FM Station', city: body.city, logoUrl: body.logoUrl, streamUrl: body.streamUrl, active: body.active !== false };
  }
  if (resource === 'rashifal') {
    return { id, sign: body.sign || 'mesh', period: body.period || 'daily', content: body.content || '', luckyColor: body.luckyColor || 'red', luckyNumber: Number(body.luckyNumber || 1) };
  }
  return { ...body, id, active: body.active !== false };
}
