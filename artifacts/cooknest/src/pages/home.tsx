import { useGetHomeSummary } from "@workspace/api-client-react";
import { Loader2, Search, ArrowRight, Clock, Star, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

export default function Home() {
  const { user } = useAuth();
  const { data: summary, isLoading, isError } = useGetHomeSummary();

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center text-primary">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (isError || !summary) {
    return (
      <div className="p-6 text-center text-muted-foreground mt-20">
        Failed to load home data. Please try again.
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-background">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Delivering to</p>
            <div className="flex items-center text-foreground font-bold text-sm">
              <MapPin className="h-4 w-4 text-primary mr-1" />
              <span>Electronic City, Phase 1</span>
            </div>
          </div>
          <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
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
      {summary.activeBooking && (
        <div className="p-5">
          <Link href={`/tracking/${summary.activeBooking.id}`}>
            <motion.div 
              whileTap={{ scale: 0.98 }}
              className="bg-primary text-primary-foreground p-4 rounded-2xl shadow-lg shadow-primary/25 flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-semibold opacity-90 mb-1">Ongoing Order</p>
                <p className="font-bold">{summary.activeBooking.status.replace('_', ' ').toUpperCase()}</p>
              </div>
              <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center">
                <ArrowRight className="h-5 w-5" />
              </div>
            </motion.div>
          </Link>
        </div>
      )}

      {/* Hero / Promotions */}
      <div className="px-5 py-4">
        <div className="relative rounded-2xl overflow-hidden bg-zinc-900 aspect-[2/1] shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10" />
          <div className="absolute inset-0 z-20 p-5 flex flex-col justify-center">
            <span className="text-primary font-bold tracking-wider text-xs uppercase mb-2">Pro Cooks Only</span>
            <h2 className="text-white text-2xl font-black leading-tight mb-2">Book a Cook.<br/>In 20 Minutes.</h2>
            <Link href="/book">
              <Button size="sm" className="w-max rounded-lg bg-primary text-white hover:bg-primary/90 mt-2">
                Book Now
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Cuisine Categories */}
      <div className="px-5 py-4">
        <h3 className="text-lg font-bold text-foreground mb-4">Explore Cuisines</h3>
        <div className="grid grid-cols-4 gap-4">
          {summary.cuisineCategories?.map((cat, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 cursor-pointer group">
              <div className="w-[72px] h-[72px] rounded-full overflow-hidden bg-muted p-1 border border-border group-hover:border-primary transition-colors">
                <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover rounded-full" />
              </div>
              <span className="text-xs font-semibold text-center leading-tight">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Dishes */}
      <div className="px-5 py-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-foreground">Trending Dishes</h3>
          <span className="text-sm text-primary font-semibold">See all</span>
        </div>
        <div className="space-y-4">
          {summary.popularDishes?.map((dish) => (
            <div key={dish.id} className="flex gap-4 p-4 rounded-2xl bg-card border border-border/50 shadow-sm">
              <div className="h-24 w-24 rounded-xl overflow-hidden bg-muted shrink-0">
                {dish.imageUrl ? (
                  <img src={dish.imageUrl} alt={dish.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full bg-zinc-800 flex items-center justify-center text-zinc-500">No Img</div>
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
                <div className="flex items-center text-xs text-muted-foreground font-medium">
                  <Star className="h-3 w-3 text-amber-400 mr-1 fill-amber-400" />
                  <span className="mr-3">{dish.popularityScore || '4.5'}</span>
                  <span className="capitalize">{dish.complexity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
