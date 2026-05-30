import { Router, type IRouter } from "express";
import {
  ListDishesQueryParams,
  ListDishesResponse,
  GetDishParams,
  GetDishResponse,
  GetPopularDishesResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const ALL_DISHES = [
  // --- SOUTH INDIAN / VEG ---
  { id: "d1", name: "Upma", cuisine: "South Indian", category: "Veg", complexity: "Basic", isVeg: true, description: "Classic semolina breakfast dish with mustard seeds and curry leaves", imageUrl: null, popularityScore: 4.2 },
  { id: "d2", name: "Lemon Rice", cuisine: "South Indian", category: "Veg", complexity: "Basic", isVeg: true, description: "Tangy rice tempered with lemon, mustard seeds and peanuts", imageUrl: null, popularityScore: 4.4 },
  { id: "d3", name: "Curd Rice", cuisine: "South Indian", category: "Veg", complexity: "Basic", isVeg: true, description: "Cooling curd rice with pomegranate seeds and curry leaves", imageUrl: null, popularityScore: 4.3 },
  { id: "d4", name: "Jeera Rice", cuisine: "South Indian", category: "Veg", complexity: "Basic", isVeg: true, description: "Fragrant basmati rice tempered with cumin seeds", imageUrl: null, popularityScore: 4.1 },
  { id: "d5", name: "Dal Tadka", cuisine: "North Indian", category: "Veg", complexity: "Standard", isVeg: true, description: "Yellow lentils tempered with ghee, garlic and spices", imageUrl: null, popularityScore: 4.7 },
  { id: "d6", name: "Paneer Bhurji", cuisine: "North Indian", category: "Veg", complexity: "Standard", isVeg: true, description: "Scrambled cottage cheese with onions, tomatoes and spices", imageUrl: null, popularityScore: 4.6 },
  { id: "d7", name: "Tomato Rice", cuisine: "South Indian", category: "Veg", complexity: "Standard", isVeg: true, description: "Tangy tomato-infused rice with South Indian spices", imageUrl: null, popularityScore: 4.2 },
  { id: "d8", name: "Pongal", cuisine: "South Indian", category: "Veg", complexity: "Standard", isVeg: true, description: "Comforting rice and lentil porridge with black pepper and ginger", imageUrl: null, popularityScore: 4.5 },
  { id: "d9", name: "Rajma Rice", cuisine: "North Indian", category: "Veg", complexity: "Standard", isVeg: true, description: "Rich kidney bean curry served with steamed basmati rice", imageUrl: null, popularityScore: 4.8 },
  { id: "d10", name: "Aloo Paratha", cuisine: "North Indian", category: "Veg", complexity: "Complex", isVeg: true, description: "Stuffed whole wheat flatbread with spiced potato filling and butter", imageUrl: null, popularityScore: 4.9 },
  // --- NON-VEG ---
  { id: "d11", name: "Egg Roast", cuisine: "South Indian", category: "Non-Veg", complexity: "Basic", isVeg: false, description: "Kerala-style spiced egg roast in a rich masala gravy", imageUrl: null, popularityScore: 4.5 },
  { id: "d12", name: "Fish Fry", cuisine: "South Indian", category: "Non-Veg", complexity: "Basic", isVeg: false, description: "Crispy marinated fish fried to golden perfection with coastal spices", imageUrl: null, popularityScore: 4.6 },
  { id: "d13", name: "Chicken Curry", cuisine: "South Indian", category: "Non-Veg", complexity: "Standard", isVeg: false, description: "Slow-cooked chicken in a fragrant coconut and spice gravy", imageUrl: null, popularityScore: 4.8 },
  { id: "d14", name: "Chicken Fry", cuisine: "South Indian", category: "Non-Veg", complexity: "Standard", isVeg: false, description: "Crispy deep-fried chicken with South Indian masala", imageUrl: null, popularityScore: 4.7 },
  { id: "d15", name: "Egg Curry", cuisine: "South Indian", category: "Non-Veg", complexity: "Standard", isVeg: false, description: "Boiled eggs in a rich tomato-onion masala curry", imageUrl: null, popularityScore: 4.4 },
  { id: "d16", name: "Butter Chicken", cuisine: "North Indian", category: "Non-Veg", complexity: "Complex", isVeg: false, description: "Tender chicken in a velvety tomato-cream sauce with aromatic spices", imageUrl: null, popularityScore: 4.9 },
  { id: "d17", name: "Keema Masala", cuisine: "North Indian", category: "Non-Veg", complexity: "Complex", isVeg: false, description: "Minced lamb cooked with peas in a spiced onion-tomato masala", imageUrl: null, popularityScore: 4.7 },
  { id: "d18", name: "Chicken Sukka", cuisine: "South Indian", category: "Non-Veg", complexity: "Complex", isVeg: false, description: "Dry-roasted chicken with Mangalorean spices and freshly grated coconut", imageUrl: null, popularityScore: 4.8 },
];

router.get("/dishes", async (req, res): Promise<void> => {
  const parsed = ListDishesQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  let dishes = [...ALL_DISHES];
  const { cuisine, complexity, category } = parsed.data;

  if (cuisine) {
    dishes = dishes.filter((d) => d.cuisine.toLowerCase() === cuisine.toLowerCase());
  }
  if (complexity) {
    dishes = dishes.filter((d) => d.complexity.toLowerCase() === complexity.toLowerCase());
  }
  if (category) {
    const isVeg = category.toLowerCase() === "veg";
    dishes = dishes.filter((d) => d.isVeg === isVeg);
  }

  res.json(ListDishesResponse.parse(dishes));
});

router.get("/dishes/popular", async (_req, res): Promise<void> => {
  const popular = [...ALL_DISHES]
    .sort((a, b) => (b.popularityScore ?? 0) - (a.popularityScore ?? 0))
    .slice(0, 8);

  res.json(GetPopularDishesResponse.parse(popular));
});

router.get("/dishes/:id", async (req, res): Promise<void> => {
  const params = GetDishParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const dish = ALL_DISHES.find((d) => d.id === params.data.id);
  if (!dish) {
    res.status(404).json({ error: "Dish not found" });
    return;
  }

  res.json(GetDishResponse.parse(dish));
});

export default router;
