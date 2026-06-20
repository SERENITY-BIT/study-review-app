import axios from "axios";

let accessToken: string | null = null;
let tokenExpiry: number = 0;

async function getAccessToken(): Promise<string> {
  if (accessToken && Date.now() < tokenExpiry) {
    return accessToken;
  }
  const apiKey = process.env.BAIDU_OCR_API_KEY!;
  const secretKey = process.env.BAIDU_OCR_SECRET_KEY!;

  const res = await axios.post(
    `https://aip.baidubce.com/oauth/2.0/token?grant_type=client_credentials&client_id=${apiKey}&client_secret=${secretKey}`
  );
  accessToken = res.data.access_token;
  tokenExpiry = Date.now() + (res.data.expires_in - 300) * 1000;
  return accessToken!;
}

export async function recognizeHandwriting(imageBase64: string): Promise<string> {
  const token = await getAccessToken();
  const res = await axios.post(
    `https://aip.baidubce.com/rest/2.0/ocr/v1/handwriting?access_token=${token}`,
    { image: imageBase64 },
    { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
  );
  const words = res.data.words_result || [];
  return words.map((w: any) => w.words).join("\n");
}
