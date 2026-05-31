import { Router, type IRouter } from "express";
import { GetHomeSummaryResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const POPULAR_DISHES = [
  { id: "d9", name: "Rajma Rice", cuisine: "North Indian", category: "Veg", complexity: "Standard", isVeg: true, description: "Rich kidney bean curry with steamed basmati", imageUrl: null, popularityScore: 4.8 },
  { id: "d16", name: "Butter Chicken", cuisine: "North Indian", category: "Non-Veg", complexity: "Complex", isVeg: false, description: "Velvety tomato-cream chicken", imageUrl: null, popularityScore: 4.9 },
  { id: "d10", name: "Aloo Paratha", cuisine: "North Indian", category: "Veg", complexity: "Complex", isVeg: true, description: "Stuffed whole wheat flatbread with butter", imageUrl: null, popularityScore: 4.9 },
  { id: "d13", name: "Chicken Curry", cuisine: "South Indian", category: "Non-Veg", complexity: "Standard", isVeg: false, description: "Slow-cooked in coconut and spice gravy", imageUrl: null, popularityScore: 4.8 },
  { id: "d5", name: "Dal Tadka", cuisine: "North Indian", category: "Veg", complexity: "Standard", isVeg: true, description: "Yellow lentils with ghee tadka", imageUrl: null, popularityScore: 4.7 },
  { id: "d18", name: "Chicken Sukka", cuisine: "South Indian", category: "Non-Veg", complexity: "Complex", isVeg: false, description: "Mangalorean dry-roasted chicken", imageUrl: null, popularityScore: 4.8 },
];

router.get("/home/summary", async (_req, res): Promise<void> => {
  const summary = {
    cuisineCategories: [
      { name: "South Indian", imageUrl: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400", dishCount: 10 },
      { name: "North Indian", imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400", dishCount: 8 },
      { name: "Veg", imageUrl: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400", dishCount: 10 },
      { name: "Non-Veg", imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400", dishCount: 8 },
    ],
    popularDishes: POPULAR_DISHES,
    promotions: [
      {
        id: "promo-1",
        title: "First Booking Free cook in your kitchen",
        description: "Get Rs.49 off on your first instant booking",
        discount: "Rs.49 OFF",
        imageUrl: null,
      },
      {
        id: "promo-2",
        title: "Weekend Special",
        description: "20% off on all bookings this weekend",
        discount: "20% OFF",
        imageUrl: null,
      },
      {
        id: "promo-3",
        title: "Subscribe & Save",
        description: "Get up to 30% off with a monthly subscription",
        discount: "Up to 30%",
        imageUrl: null,
      },
    ],
    // activeBooking is optional — omit when none exists
  };

  res.json(GetHomeSummaryResponse.parse(summary));
});

export default router;
