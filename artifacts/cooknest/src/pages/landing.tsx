import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div className="flex flex-col min-h-[100dvh] w-full bg-background relative overflow-hidden">
      <div className="absolute top-0 w-full h-[50vh] bg-gradient-to-b from-primary/20 to-transparent -z-10" />
      
      <main className="flex-1 flex flex-col pt-12 px-6 pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex flex-col justify-center"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wide uppercase mb-6 w-max">
            CookNest Exclusives
          </div>
          <h1 className="text-5xl font-black text-foreground tracking-tight leading-[1.1] mb-4">
            Fresh Meals, Cooked at your Home<br />
            <span className="text-primary">in 20 Minutes.</span>
          </h1>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed font-medium">
            Book a trusted home cook who arrives fast and cooks fresh food right in your kitchen.
          </p>
          
          <div className="mt-auto">
            <Link href="/home">
              <Button size="lg" className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl shadow-primary/30">
                Explore the App
              </Button>
            </Link>
            <p className="text-center text-xs text-muted-foreground mt-4 font-medium">
              Currently serving Electronic City, Bengaluru
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
