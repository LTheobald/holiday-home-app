import type { NextApiRequest, NextApiResponse } from 'next'
export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.json({ temp: 12, summary: 'Mainly clear', humidity: 87, wind_kmh: 5 })
}
