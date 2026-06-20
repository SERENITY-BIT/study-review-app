import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { keyword } = await req.json();
    if (!keyword) return NextResponse.json({ error: "Missing keyword" }, { status: 400 });

    const url =
      "https://api.bilibili.com/x/web-interface/search/all/v2?keyword=" +
      encodeURIComponent(keyword) +
      "&page=1";

    const resp = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Referer: "https://www.bilibili.com",
        "Accept-Language": "zh-CN,zh;q=0.9",
        Cookie: "buvid3=infoc; buvid4=infoc; fingerprint=infoc",
      },
    });

    const text = await resp.text();
    const data = JSON.parse(text);

    if (data?.code === 0 && data?.data?.result) {
      for (const r of data.data.result) {
        if (r.result_type === "video" && r.data?.length > 0) {
          const best = r.data[0];
          return NextResponse.json({
            embed_url: "https://player.bilibili.com/player.html?bvid=" + best.bvid + "&autoplay=1",
            bv_id: best.bvid,
            title: best.title || "",
          });
        }
      }
    }

    return NextResponse.json({ embed_url: "", note: "No video found" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}