export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { amount, order_id, description } = req.body;
  const apiKey = process.env.DAFTAR_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'مفتاح الربط DAFTAR_API_KEY غير مضاف في Vercel' });
  }

  try {
    const response = await fetch('https://daftarcash.com/api/v1/payments/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        amount: amount,
        order_id: order_id || "SHADOW_" + Date.now(),
        description: description || "طلب من متجر SHADOW Z",
        redirect_url: `https://${req.headers.host}/success.html`
      })
    });

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'فشل الاتصال ببوابة دفتر كاش' });
  }
}
