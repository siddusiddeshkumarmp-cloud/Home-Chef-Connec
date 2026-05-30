import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChefHat, MapPin, Clock, CreditCard, Bell, Shield, ChevronRight, Package, Star } from "lucide-react";

const DEMO_USER = {
  name: "Demo User",
  email: "demo@cooknest.in",
  phone: "+91 98765 43210",
  address: "Electronic City Phase 1, Bengaluru, Karnataka 560100",
  memberSince: "Jan 2025",
  totalBookings: 12,
  avgRating: 4.8,
};

const DEMO_ORDERS = [
  { id: "bk-001", dishes: "Butter Chicken, Naan", date: "Today, 2:30 PM", status: "Completed", amount: 349, cook: "Priya S." },
  { id: "bk-002", dishes: "Dal Tadka, Jeera Rice", date: "Yesterday, 7:00 PM", status: "Completed", amount: 249, cook: "Ravi K." },
  { id: "bk-003", dishes: "Rajma Rice", date: "May 27, 12:00 PM", status: "Completed", amount: 249, cook: "Meena R." },
];

const MENU_ITEMS = [
  { icon: MapPin, label: "Saved Addresses", hint: "Electronic City" },
  { icon: CreditCard, label: "Payment Methods", hint: "UPI · COD" },
  { icon: Bell, label: "Notifications", hint: "On" },
  { icon: Shield, label: "Privacy & Security", hint: "" },
];

export default function Profile() {
  return (
    <div className="flex flex-col min-h-screen bg-background pb-6">
      {/* Header */}
      <header className="px-5 pt-6 pb-5 bg-card border-b border-border">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
            <span className="text-primary font-black text-2xl">D</span>
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-black text-foreground truncate">{DEMO_USER.name}</h1>
            <p className="text-sm text-muted-foreground truncate">{DEMO_USER.email}</p>
            <p className="text-xs text-muted-foreground mt-0.5">Member since {DEMO_USER.memberSince}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          <div className="bg-muted/60 rounded-xl p-3 text-center">
            <p className="text-xl font-black text-foreground">{DEMO_USER.totalBookings}</p>
            <p className="text-[11px] text-muted-foreground font-medium mt-0.5">Bookings</p>
          </div>
          <div className="bg-muted/60 rounded-xl p-3 text-center">
            <div className="flex items-center justify-center gap-1">
              <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
              <p className="text-xl font-black text-foreground">{DEMO_USER.avgRating}</p>
            </div>
            <p className="text-[11px] text-muted-foreground font-medium mt-0.5">Avg Rating</p>
          </div>
          <div className="bg-primary/10 rounded-xl p-3 text-center">
            <div className="flex items-center justify-center gap-1">
              <ChefHat className="h-4 w-4 text-primary" />
              <p className="text-xl font-black text-primary">Pro</p>
            </div>
            <p className="text-[11px] text-muted-foreground font-medium mt-0.5">Plan</p>
          </div>
        </div>
      </header>

      <div className="px-5 py-5 space-y-5">
        {/* Recent Orders */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-foreground">Recent Orders</h2>
            <span className="text-xs text-primary font-semibold">See all</span>
          </div>
          <div className="space-y-2">
            {DEMO_ORDERS.map((order) => (
              <motion.div
                key={order.id}
                whileTap={{ scale: 0.98 }}
                className="bg-card border border-border/60 rounded-xl p-4 flex items-center gap-3"
              >
                <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground truncate">{order.dishes}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                    <span className="text-muted-foreground">·</span>
                    <p className="text-xs text-muted-foreground">{order.cook}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-sm text-foreground">Rs.{order.amount}</p>
                  <span className="text-[10px] text-green-500 font-bold bg-green-500/10 px-1.5 py-0.5 rounded">
                    {order.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Account Details */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-3">Account Details</h2>
          <div className="bg-card border border-border/60 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-border/40">
              <p className="text-xs text-muted-foreground font-medium mb-0.5">Phone</p>
              <p className="text-sm font-semibold text-foreground">{DEMO_USER.phone}</p>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs text-muted-foreground font-medium mb-0.5">Default Address</p>
              <p className="text-sm font-semibold text-foreground">{DEMO_USER.address}</p>
            </div>
          </div>
        </div>

        {/* Settings Menu */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-3">Settings</h2>
          <div className="bg-card border border-border/60 rounded-xl overflow-hidden divide-y divide-border/40">
            {MENU_ITEMS.map(({ icon: Icon, label, hint }) => (
              <motion.div
                key={label}
                whileTap={{ scale: 0.98 }}
                className="flex items-center px-4 py-4 cursor-pointer hover:bg-muted/40 transition-colors"
              >
                <div className="h-8 w-8 bg-muted rounded-lg flex items-center justify-center mr-3 shrink-0">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
                {hint && <span className="text-xs text-muted-foreground mr-2">{hint}</span>}
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Subscription CTA */}
        <Link href="/subscriptions">
          <motion.div
            whileTap={{ scale: 0.98 }}
            className="bg-zinc-900 rounded-2xl p-5 flex items-center justify-between border border-zinc-800"
          >
            <div>
              <p className="text-xs text-primary font-bold uppercase tracking-wider mb-1">Save More</p>
              <h4 className="text-white font-black text-base">Subscribe & Save up to 30%</h4>
              <p className="text-zinc-400 text-sm mt-1">Plans starting at Rs.999/month</p>
            </div>
            <ChevronRight className="h-6 w-6 text-primary shrink-0" />
          </motion.div>
        </Link>
      </div>
    </div>
  );
}
