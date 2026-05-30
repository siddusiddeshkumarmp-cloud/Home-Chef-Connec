import { Router, type IRouter } from "express";
import { CalculatePriceBody, CalculatePriceResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const PRICING_TABLE: Record<string, Record<number, number>> = {
  Basic:    { 1: 149, 2: 299, 3: 399 },
  Standard: { 1: 249, 2: 449, 3: 649 },
  Complex:  { 1: 349, 2: 599, 3: 799 },
};

const DISH_COMPLEXITY: Record<string, string> = {
  d1: "Basic", d2: "Basic", d3: "Basic", d4: "Basic",
  d11: "Basic", d12: "Basic",
  d5: "Standard", d6: "Standard", d7: "Standard", d8: "Standard", d9: "Standard",
  d13: "Standard", d14: "Standard", d15: "Standard",
  d10: "Complex",
  d16: "Complex", d17: "Complex", d18: "Complex",
};

const COMPLEXITY_ORDER = ["Basic", "Standard", "Complex"];

router.post("/pricing/calculate", async (req, res): Promise<void> => {
  const parsed = CalculatePriceBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { dishIds, durationHours, isInstant } = parsed.data;

  // Auto-detect complexity from selected dishes (highest wins)
  let detectedComplexity = "Basic";
  for (const dishId of dishIds) {
    const complexity = DISH_COMPLEXITY[dishId] ?? "Basic";
    if (COMPLEXITY_ORDER.indexOf(complexity) > COMPLEXITY_ORDER.indexOf(detectedComplexity)) {
      detectedComplexity = complexity;
    }
  }

  const cookingCharge = PRICING_TABLE[detectedComplexity]?.[durationHours] ?? 149;
  const instantFee = isInstant ? 49 : 0;
  const total = cookingCharge + instantFee;

  const breakdown = `${detectedComplexity} dishes • ${durationHours}hr session${isInstant ? " • Instant booking" : ""}`;

  res.json(
    CalculatePriceResponse.parse({
      cookingCharge,
      instantFee,
      total,
      complexity: detectedComplexity,
      durationHours,
      breakdown,
    })
  );
});

export default router;
