import { Router, type IRouter } from "express";
import {
  ListBookingsQueryParams,
  ListBookingsResponse,
  CreateBookingBody,
  GetBookingParams,
  GetBookingResponse,
  CancelBookingParams,
  CancelBookingResponse,
  GetRecentBookingsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

// In-memory store (Supabase handles real persistence; this provides demo data)
const DEMO_BOOKINGS = [
  {
    id: "bk-demo-1",
    userId: "demo-user",
    cookId: null,
    cookName: null,
    cookPhoto: null,
    cookRating: null,
    status: "pending",
    durationHours: 2,
    cuisine: "South Indian",
    address: "Electronic City Phase 1, Bengaluru",
    isInstant: true,
    scheduledAt: null,
    totalAmount: 449,
    paymentMethod: "upi",
    cookingPreferences: "Less spicy please",
    eta: null,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    dishNames: ["Chicken Curry", "Curd Rice"],
  },
];

const bookingsStore = [...DEMO_BOOKINGS];

router.get("/bookings", async (req, res): Promise<void> => {
  const parsed = ListBookingsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  let bookings = [...bookingsStore];

  if (parsed.data.status) {
    bookings = bookings.filter((b) => b.status === parsed.data.status);
  }

  if (parsed.data.limit) {
    bookings = bookings.slice(0, parsed.data.limit);
  }

  res.json(ListBookingsResponse.parse(bookings));
});

router.post("/bookings", async (req, res): Promise<void> => {
  const parsed = CreateBookingBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const DISH_NAMES: Record<string, string> = {
    d1: "Upma", d2: "Lemon Rice", d3: "Curd Rice", d4: "Jeera Rice",
    d5: "Dal Tadka", d6: "Paneer Bhurji", d7: "Tomato Rice", d8: "Pongal", d9: "Rajma Rice",
    d10: "Aloo Paratha", d11: "Egg Roast", d12: "Fish Fry", d13: "Chicken Curry",
    d14: "Chicken Fry", d15: "Egg Curry", d16: "Butter Chicken", d17: "Keema Masala", d18: "Chicken Sukka",
  };

  const PRICING: Record<string, Record<number, number>> = {
    Basic: { 1: 149, 2: 299, 3: 399 },
    Standard: { 1: 249, 2: 449, 3: 649 },
    Complex: { 1: 349, 2: 599, 3: 799 },
  };

  const DISH_COMPLEXITY: Record<string, string> = {
    d1: "Basic", d2: "Basic", d3: "Basic", d4: "Basic", d11: "Basic", d12: "Basic",
    d5: "Standard", d6: "Standard", d7: "Standard", d8: "Standard", d9: "Standard",
    d13: "Standard", d14: "Standard", d15: "Standard",
    d10: "Complex", d16: "Complex", d17: "Complex", d18: "Complex",
  };

  const COMPLEXITY_ORDER = ["Basic", "Standard", "Complex"];
  let complexity = "Basic";
  for (const id of parsed.data.dishIds) {
    const c = DISH_COMPLEXITY[id] ?? "Basic";
    if (COMPLEXITY_ORDER.indexOf(c) > COMPLEXITY_ORDER.indexOf(complexity)) {
      complexity = c;
    }
  }

  const cookingCharge = PRICING[complexity]?.[parsed.data.durationHours] ?? 149;
  const instantFee = parsed.data.isInstant ? 30 : 0;
  const total = cookingCharge + instantFee;

  const newBooking = {
    id: `bk-${Date.now()}`,
    userId: "current-user",
    cookId: null,
    cookName: null,
    cookPhoto: null,
    cookRating: null,
    status: "pending",
    durationHours: parsed.data.durationHours,
    cuisine: parsed.data.cuisine ?? null,
    address: parsed.data.address,
    isInstant: parsed.data.isInstant,
    scheduledAt: parsed.data.scheduledAt ?? null,
    totalAmount: total,
    paymentMethod: parsed.data.paymentMethod,
    cookingPreferences: parsed.data.cookingPreferences ?? null,
    eta: parsed.data.isInstant ? "20 mins" : null,
    createdAt: new Date().toISOString(),
    dishNames: parsed.data.dishIds.map((id) => DISH_NAMES[id] ?? id),
  };

  bookingsStore.unshift(newBooking);

  res.status(201).json(GetBookingResponse.parse(newBooking));
});

router.get("/bookings/recent", async (_req, res): Promise<void> => {
  const recent = bookingsStore.slice(0, 5);
  res.json(GetRecentBookingsResponse.parse(recent));
});

router.get("/bookings/:id", async (req, res): Promise<void> => {
  const params = GetBookingParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const booking = bookingsStore.find((b) => b.id === params.data.id);
  if (!booking) {
    res.status(404).json({ error: "Booking not found" });
    return;
  }

  res.json(GetBookingResponse.parse(booking));
});

router.post("/bookings/:id/cancel", async (req, res): Promise<void> => {
  const params = CancelBookingParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const idx = bookingsStore.findIndex((b) => b.id === params.data.id);
  if (idx === -1) {
    res.status(404).json({ error: "Booking not found" });
    return;
  }

  bookingsStore[idx] = { ...bookingsStore[idx], status: "cancelled" };

  res.json(CancelBookingResponse.parse(bookingsStore[idx]));
});

export default router;
