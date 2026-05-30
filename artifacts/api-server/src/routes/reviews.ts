import { Router, type IRouter } from "express";
import { CreateReviewBody } from "@workspace/api-zod";

const router: IRouter = Router();

const reviewsStore: object[] = [];

router.post("/reviews", async (req, res): Promise<void> => {
  const parsed = CreateReviewBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const review = {
    id: `rev-${Date.now()}`,
    bookingId: parsed.data.bookingId,
    cookId: null,
    rating: parsed.data.rating,
    comment: parsed.data.comment ?? null,
    createdAt: new Date().toISOString(),
  };

  reviewsStore.push(review);
  res.status(201).json(review);
});

export default router;
