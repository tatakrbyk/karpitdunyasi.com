import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  try {
    const now = await prisma.$queryRaw`SELECT NOW() as now`;
    // now dönen sonuç dizi içinde, objenin key'i 'now'
    return res.json({ ok: true, now: now[0].now });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
