import { NextApiRequest, NextApiResponse } from 'next';

type CommandRequest = {
  command: string;
};

type ApiResponse = {
  success: boolean;
  message?: string;
  data?: any;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>
) {
  if (req.method === 'POST') {
    const { command } = req.body as CommandRequest;

    // 模擬與路由器通信的邏輯
    try {
      const routerResponse = await fetch('http://router-ip/api/control', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ command }),
      });

      if (!routerResponse.ok) {
        throw new Error('Router communication failed');
      }

      const data = await routerResponse.json();
      res.status(200).json({ success: true, data });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: (error as Error).message });
    }
  } else {
    res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }
}