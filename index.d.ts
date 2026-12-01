export declare const DEFAULT_BASE_URL: string;

export declare class FamPayGateway {
  code: string;
  baseUrl: string;
  constructor(code: string, options?: { baseUrl?: string });
  createLink(amount: number, orderId: string, redirectUrl?: string): string;
  getOrder(orderId: string): Promise<{
    ok: boolean;
    order_id: string;
    status: string;
    paid: boolean;
    amount: number;
    pay_url: string;
    check_url: string;
    txn_id: string | null;
    tag: string | null;
    utr: string | null;
    verified_at: string | null;
  }>;
  isPaid(orderId: string, expectedAmount: number, tolerance?: number): Promise<boolean>;
}

export declare function verifyWebhookSignature(
  rawBody: string | Buffer,
  timestamp: string,
  signature: string,
  secret: string,
): boolean;
