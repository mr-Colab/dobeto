export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  return res.status(200).json({
    ok: true,
    service: 'DOBERTO-FLIX',
    environment: {
      sportsApiConfigured: Boolean(process.env.API_SPORTS_KEY)
    },
    timestamp: new Date().toISOString()
  });
}
