// 简易 API 频率限制（Vercel serverless 兼容）
const store = new Map<string, { count: number; resetAt: number }>();

interface RateLimitOptions {
  windowMs: number;  // 时间窗口（毫秒）
  max: number;       // 窗口内最大请求数
}

export function rateLimit(ip: string, route: string, opts: RateLimitOptions): { ok: boolean; remaining: number } {
  const key = ip + ":" + route;
  const now = Date.now();
  let entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    entry = { count: 1, resetAt: now + opts.windowMs };
    store.set(key, entry);
    return { ok: true, remaining: opts.max - 1 };
  }

  entry.count++;
  if (entry.count > opts.max) {
    return { ok: false, remaining: 0 };
  }

  return { ok: true, remaining: opts.max - entry.count };
}

// 清理过期条目，每 5 分钟执行一次
setInterval(() => {
  const now = Date.now();
  for (const [key, val] of store) {
    if (now > val.resetAt) store.delete(key);
  }
}, 5 * 60 * 1000);