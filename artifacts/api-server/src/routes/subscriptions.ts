import { Router, type IRouter } from "express";
import {
  ListSubscriptionPlansResponse,
  GetActiveSubscriptionResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const PLANS = [
  {
    id: "plan-starter",
    name: "Starter",
    price: 999,
    bookingsPerMonth: 4,
    discountPercent: 10,
    features: ["4 bookings/month", "10% off every booking", "Priority support", "Free instant booking fee"],
  },
  {
    id: "plan-home",
    name: "Home Chef",
    price: 1999,
    bookingsPerMonth: 10,
    discountPercent: 20,
    features: ["10 bookings/month", "20% off every booking", "Dedicated support", "Free instant booking fee", "Same-day scheduling"],
  },
  {
    id: "plan-premium",
    name: "Premium Family",
    price: 3499,
    bookingsPerMonth: 20,
    discountPercent: 30,
    features: ["20 bookings/month", "30% off every booking", "VIP support 24/7", "Free instant booking fee", "Same-day scheduling", "Preferred cook assignment"],
  },
];

router.get("/subscriptions/plans", async (_req, res): Promise<void> => {
  res.json(ListSubscriptionPlansResponse.parse(PLANS));
});

router.get("/subscriptions/active", async (_req, res): Promise<void> => {
  // Return a demo active subscription or 404 for no subscription
  res.status(404).json({ error: "No active subscription" });
});

export default router;
