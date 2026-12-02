# fampay-gateway (Node.js / TypeScript SDK)

Official zero-dependency Node.js & TypeScript SDK for **[SR King FamPay Gateway](https://pay.srkings.in)**.

```js
import { FamPayGateway, verifyWebhookSignature } from "fampay-gateway";

const gw = new FamPayGateway("YOUR_GATEWAY_CODE");
const payUrl = gw.createLink(199, "ORD1001", "https://yoursite.com/thanks");
const paid = await gw.isPaid("ORD1001", 199);
```

- Dashboard: [https://pay.srkings.in/dashboard](https://pay.srkings.in/dashboard)
- Free UPI QR Tool: [https://pay.srkings.in/tools](https://pay.srkings.in/tools)
- Integration Docs: [https://pay.srkings.in/integration](https://pay.srkings.in/integration)
