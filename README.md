# fampay-gateway (Node.js / TypeScript SDK)

Official zero-dependency Node.js & TypeScript SDK for **[SR King FamPay Gateway](https://fampaygateway.lovable.app)**.

```js
import { FamPayGateway, verifyWebhookSignature } from "fampay-gateway";

const gw = new FamPayGateway("YOUR_GATEWAY_CODE");
const payUrl = gw.createLink(199, "ORD1001", "https://yoursite.com/thanks");
const paid = await gw.isPaid("ORD1001", 199);
```

- Dashboard: [https://fampaygateway.lovable.app/dashboard](https://fampaygateway.lovable.app/dashboard)
- Free UPI QR Tool: [https://fampaygateway.lovable.app/tools](https://fampaygateway.lovable.app/tools)
- Integration Docs: [https://fampaygateway.lovable.app/integration](https://fampaygateway.lovable.app/integration)
