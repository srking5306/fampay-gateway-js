import crypto from "node:crypto";

export const DEFAULT_BASE_URL = "https://fampaygateway.lovable.app";

export class FamPayGateway {
  constructor(code, options = {}) {
    const clean = String(code || "").trim().toUpperCase();
    if (!clean) throw new Error("Gateway code is required.");
    this.code = clean;
    this.baseUrl = (options.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, "");
  }

  createLink(amount, orderId, redirectUrl = "") {
    const amt = Number(amount);
    if (!Number.isFinite(amt) || amt <= 0 || amt > 100000) {
      throw new Error("amount must be between 0.01 and 100000 INR.");
    }
    let url = `${this.baseUrl}/pay/${this.code}/${amt}?order_id=${encodeURIComponent(String(orderId).trim())}`;
    if (redirectUrl && redirectUrl.trim()) {
      const safe = redirectUrl.trim().replace(/#/g, "%23").replace(/\s/g, "%20");
      url += `&redirect_url=${safe}`;
    }
    return url;
  }

  async getOrder(orderId) {
    const url = `${this.baseUrl}/api/public/order?code=${encodeURIComponent(this.code)}&order_id=${encodeURIComponent(String(orderId).trim())}`;
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    return res.json();
  }

  async isPaid(orderId, expectedAmount, tolerance = 0.5) {
    const data = await this.getOrder(orderId);
    const amt = Number(data?.amount || 0);
    return data?.paid === true && amt >= expectedAmount && amt <= expectedAmount + tolerance;
  }
}

export function verifyWebhookSignature(rawBody, timestamp, signature, secret) {
  if (!rawBody || !timestamp || !signature || !secret) return false;
  const payload = Buffer.concat([
    Buffer.from(`${timestamp}.`, "utf8"),
    Buffer.isBuffer(rawBody) ? rawBody : Buffer.from(String(rawBody), "utf8"),
  ]);
  const expected = "sha256=" + crypto.createHmac("sha256", secret).update(payload).digest("hex");
  const a = Buffer.from(String(signature).trim(), "utf8");
  const b = Buffer.from(expected, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
