import { useGetHomeSummary } from "@workspace/api-client-react";
import { Search, ArrowRight, Clock, Star, MapPin, ChefHat } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

const FALLBACK_CATEGORIES = [
  { name: "South Indian", imageUrl: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400", dishCount: 10 },
  { name: "North Indian", imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400", dishCount: 8 },
  { name: "Veg", imageUrl: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400", dishCount: 10 },
  { name: "Non-Veg", imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400", dishCount: 8 },
];

const FALLBACK_DISHES = [
  { id: "d9", name: "Rajma Rice", cuisine: "North Indian", complexity: "Standard", isVeg: true, description: "Rich kidney bean curry with steamed basmati", popularityScore: 4.8, imageUrl: null },
  { id: "d16", name: "Butter Chicken", cuisine: "North Indian", complexity: "Complex", isVeg: false, description: "Velvety tomato-cream chicken", popularityScore: 4.9, imageUrl: null },
  { id: "d10", name: "Aloo Paratha", cuisine: "North Indian", complexity: "Complex", isVeg: true, description: "Stuffed whole wheat flatbread with butter", popularityScore: 4.9, imageUrl: null },
  { id: "d13", name: "Chicken Curry", cuisine: "South Indian", complexity: "Standard", isVeg: false, description: "Slow-cooked in coconut and spice gravy", popularityScore: 4.8, imageUrl: null },
  { id: "d5", name: "Dal Tadka", cuisine: "North Indian", complexity: "Standard", isVeg: true, description: "Yellow lentils with ghee tadka", popularityScore: 4.7, imageUrl: null },
  { id: "d18", name: "Chicken Sukka", cuisine: "South Indian", complexity: "Complex", isVeg: false, description: "Mangalorean dry-roasted chicken", popularityScore: 4.8, imageUrl: null },
];

const FALLBACK_PROMOS = [
  { id: "p1", title: "First Booking Offer", description: "Get Rs.49 off on your first instant booking", discount: "Rs.49 OFF", imageUrl: null },
  { id: "p2", title: "Weekend Special", description: "20% off on all bookings this weekend", discount: "20% OFF", imageUrl: null },
];

export default function Home() {
  const { user } = useAuth();
  const { data: summary, isLoading } = useGetHomeSummary();

  const categories = summary?.cuisineCategories ?? FALLBACK_CATEGORIES;
  const popularDishes = summary?.popularDishes ?? FALLBACK_DISHES;
  const promotions = summary?.promotions ?? FALLBACK_PROMOS;

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-background">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Delivering to</p>
            <div className="flex items-center text-foreground font-bold text-sm">
              <MapPin className="h-4 w-4 text-primary mr-1" />
              <span>Electronic City, Bengaluru</span>
            </div>
          </div>
          <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
            {user?.email?.charAt(0).toUpperCase() || 'U'}
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search for dishes, cuisines..."
            className="pl-10 h-12 bg-muted/50 border-none rounded-xl text-base"
          />
        </div>
      </header>

      {/* Active Booking Banner */}
      {summary?.activeBooking && (
        <div className="px-5 pt-4">
          <Link href={`/tracking/${summary.activeBooking.id}`}>
            <motion.div
              whileTap={{ scale: 0.98 }}
              className="bg-primary text-primary-foreground p-4 rounded-2xl shadow-lg shadow-primary/25 flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-semibold opacity-90 mb-1">Ongoing Order</p>
                <p className="font-bold capitalize">{summary.activeBooking.status.replace(/_/g, ' ')}</p>
              </div>
              <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center">
                <ArrowRight className="h-5 w-5" />
              </div>
            </motion.div>
          </Link>
        </div>
      )}

      {/* Hero Banner */}
      <div className="px-5 py-4">
        <div className="relative rounded-2xl overflow-hidden bg-zinc-900 min-h-[140px] shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/40 via-zinc-900 to-zinc-900" />
          <div className="relative z-10 p-5 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-primary font-bold tracking-wider text-xs uppercase">Cook arrives in 20 minutes</span>
            </div>
            <h2 className="text-white text-2xl font-black leading-tight mb-3">
              Fresh food cooked<br />in your kitchen.
            </h2>
            <Link href="/book">
              <Button size="sm" className="w-max rounded-xl bg-primary text-white hover:bg-primary/90 font-bold px-6">
                Book Now
              </Button>
            </Link>
          </div>
          <div className="absolute right-4 bottom-4 opacity-10">
            <ChefHat className="h-20 w-20 text-white" />
          </div>
        </div>
      </div>

      {/* Promotions */}
      {promotions.length > 0 && (
        <div className="px-5 pb-2">
          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
            {promotions.map((promo) => (
              <div key={promo.id} className="shrink-0 bg-gradient-to-r from-primary/10 to-orange-500/5 border border-primary/20 rounded-xl p-3 min-w-[200px]">
                <span className="text-primary font-black text-sm">{promo.discount}</span>
                <p className="text-foreground font-bold text-sm mt-0.5">{promo.title}</p>
                <p className="text-muted-foreground text-xs mt-1">{promo.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cuisine Categories */}
      <div className="px-5 py-4">
        <h3 className="text-lg font-bold text-foreground mb-4">Explore Cuisines</h3>
        {isLoading ? (
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <Skeleton className="w-[72px] h-[72px] rounded-full" />
                <Skeleton className="h-3 w-14" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-4">
            {categories.map((cat, idx) => (
              <Link key={idx} href={`/book`}>
                <div className="flex flex-col items-center gap-2 cursor-pointer group" data-testid={`category-${cat.name.toLowerCase().replace(' ', '-')}`}>
                  <div className="w-[72px] h-[72px] rounded-full overflow-hidden bg-muted border border-border group-active:border-primary transition-colors">
                    <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-xs font-semibold text-center leading-tight">{cat.name}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Popular Dishes */}
      <div className="px-5 py-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-foreground">Trending Dishes</h3>
          <Link href="/book">
            <span className="text-sm text-primary font-semibold">See all</span>
          </Link>
        </div>
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-2xl bg-card border border-border/50">
                <Skeleton className="h-24 w-24 rounded-xl shrink-0" />
                <div className="flex-1 space-y-2 py-1">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {popularDishes.map((dish) => (
              <Link key={dish.id} href={`/book?dish=${dish.id}`}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex gap-4 p-4 rounded-2xl bg-card border border-border/50 shadow-sm cursor-pointer hover:border-primary/40 hover:shadow-md transition-shadow"
                  data-testid={`dish-card-${dish.id}`}
                >
                  <div className="h-24 w-24 rounded-xl overflow-hidden bg-muted shrink-0 flex items-center justify-center">
                    {dish.imageUrl ? (
                      <img src={dish.imageUrl} alt={dish.name} className="h-full w-full object-cover" />
                    ) : (
                      <ChefHat className="h-10 w-10 text-muted-foreground/40" />
                    )}
                  </div>
                  <div className="flex-1 py-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-foreground leading-tight">{dish.name}</h4>
                      <div className={`text-[10px] px-2 py-0.5 rounded-sm font-bold ${dish.isVeg ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {dish.isVeg ? 'VEG' : 'NON-VEG'}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{dish.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-xs text-muted-foreground font-medium">
                        <Star className="h-3 w-3 text-amber-400 mr-1 fill-amber-400" />
                        <span className="mr-3">{dish.popularityScore?.toFixed(1) ?? '4.5'}</span>
                        <span className="capitalize">{dish.complexity}</span>
                      </div>
                      <span className="text-xs font-bold text-primary">Book now</span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Subscription Teaser */}
      <div className="px-5 py-4">
        <Link href="/subscriptions">
          <motion.div
            whileTap={{ scale: 0.98 }}
            className="bg-zinc-900 rounded-2xl p-5 flex items-center justify-between border border-zinc-800"
          >
            <div>
              <p className="text-xs text-primary font-bold uppercase tracking-wider mb-1">Save More</p>
              <h4 className="text-white font-black text-lg">Subscribe & Save up to 30%</h4>
              <p className="text-zinc-400 text-sm mt-1">Plans starting at Rs.999/month</p>
            </div>
            <ArrowRight className="h-6 w-6 text-primary shrink-0" />
          </motion.div>
        </Link>
      </div>
    </div>
  );
}
