import { useState, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useListDishes, useCalculatePrice, useCreateBooking } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, ArrowLeft, Plus, Info, Clock, Users, ChefHat } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const DURATION_OPTIONS = [
  { value: 1, label: "1 Hour", hint: "approx 1 person worth of food", icon: "1x" },
  { value: 2, label: "2 Hours", hint: "approx 2 persons worth of food", icon: "2x" },
  { value: 3, label: "3 Hours", hint: "approx 3 persons worth of food", icon: "3x" },
];

const PRICING: Record<string, Record<number, number>> = {
  Basic:    { 1: 149, 2: 299, 3: 399 },
  Standard: { 1: 249, 2: 449, 3: 649 },
  Complex:  { 1: 349, 2: 599, 3: 799 },
};

export default function Book() {
  const [, setLocation] = useLocation();
  const search = useSearch();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);
  const [duration, setDuration] = useState<number | null>(null);
  const [isInstant, setIsInstant] = useState(true);
  const [address, setAddress] = useState("Electronic City, Bengaluru, Karnataka, India");
  const [cookingPreferences, setCookingPreferences] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "cod">("upi");

  const { data: dishes, isLoading: loadingDishes } = useListDishes();

  // Pre-select dish from ?dish=<id> query param (e.g. from home page card tap)
  useEffect(() => {
    if (!dishes) return;
    const params = new URLSearchParams(search);
    const dishId = params.get("dish");
    if (dishId && dishes.some((d) => d.id === dishId)) {
      setSelectedDishes([dishId]);
    }
  }, [dishes, search]);

  const calculatePriceMutation = useCalculatePrice();
  const createBookingMutation = useCreateBooking();

  const [priceResult, setPriceResult] = useState<{
    cookingCharge: number;
    instantFee: number;
    total: number;
    complexity: string;
    durationHours: number;
    breakdown?: string;
  } | null>(null);

  const handleNext = async (): Promise<void> => {
    if (step === 1 && selectedDishes.length === 0) {
      toast({ title: "Select a dish", description: "Please select at least one dish to continue", variant: "destructive" });
      return;
    }
    if (step === 2 && !duration) {
      toast({ title: "Select duration", description: "Please select cooking duration", variant: "destructive" });
      return;
    }
    if (step === 3 && !address.trim()) {
      toast({ title: "Enter address", description: "Please enter your address", variant: "destructive" });
      return;
    }

    if (step === 4) {
      try {
        const result = await calculatePriceMutation.mutateAsync({
          data: {
            dishIds: selectedDishes,
            durationHours: duration as 1 | 2 | 3,
            isInstant,
          },
        });
        setPriceResult(result);
        setStep(5);
      } catch {
        toast({ title: "Price calculation failed", description: "Please try again", variant: "destructive" });
      }
    } else {
      setStep((s) => s + 1);
    }
  };

  const handleConfirm = async (): Promise<void> => {
    try {
      const result = await createBookingMutation.mutateAsync({
        data: {
          dishIds: selectedDishes,
          durationHours: duration as 1 | 2 | 3,
          address,
          isInstant,
          cookingPreferences: cookingPreferences || undefined,
          paymentMethod,
        },
      });
      setLocation(`/payment/${result.id}`);
    } catch {
      toast({ title: "Booking failed", description: "Please try again", variant: "destructive" });
    }
  };

  const DISH_COMPLEXITY: Record<string, string> = {
    d1: "Basic", d2: "Basic", d3: "Basic", d4: "Basic", d11: "Basic", d12: "Basic",
    d5: "Standard", d6: "Standard", d7: "Standard", d8: "Standard", d9: "Standard",
    d13: "Standard", d14: "Standard", d15: "Standard",
    d10: "Complex", d16: "Complex", d17: "Complex", d18: "Complex",
  };

  const COMPLEXITY_ORDER = ["Basic", "Standard", "Complex"];
  const detectedComplexity = selectedDishes.reduce((max, id) => {
    const c = DISH_COMPLEXITY[id] ?? "Basic";
    return COMPLEXITY_ORDER.indexOf(c) > COMPLEXITY_ORDER.indexOf(max) ? c : max;
  }, "Basic");

  const previewPrice = duration ? PRICING[detectedComplexity]?.[duration] ?? 149 : null;

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 bg-card border-b border-border sticky top-0 z-10 flex items-center gap-3">
        {step > 1 ? (
          <button onClick={() => setStep((s) => s - 1)} className="p-2 -ml-2 text-foreground" data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </button>
        ) : (
          <div className="w-9" />
        )}
        <div className="flex-1">
          <h1 className="font-bold text-lg text-center">Book a Cook</h1>
        </div>
        <div className="text-xs text-muted-foreground font-bold bg-muted px-2 py-1 rounded-full">{step}/5</div>
      </header>

      {/* Progress bar */}
      <div className="h-1 bg-muted">
        <motion.div
          className="h-full bg-primary rounded-r-full"
          animate={{ width: `${(step / 5) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="px-5 pt-6 flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {/* Step 1 — Select Dishes */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1">
              <h2 className="text-2xl font-black mb-1">What are you craving?</h2>
              <p className="text-muted-foreground text-sm mb-5">Select one or more dishes to prepare.</p>

              {loadingDishes ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="space-y-2">
                  {dishes?.map((dish) => {
                    const isSelected = selectedDishes.includes(dish.id);
                    return (
                      <motion.div
                        key={dish.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          setSelectedDishes((prev) =>
                            prev.includes(dish.id)
                              ? prev.filter((id) => id !== dish.id)
                              : [...prev, dish.id]
                          )
                        }
                        data-testid={`dish-select-${dish.id}`}
                        className={`p-4 rounded-xl border-2 flex items-center justify-between transition-all cursor-pointer ${
                          isSelected ? "border-primary bg-primary/5" : "border-border bg-card"
                        }`}
                      >
                        <div className="flex-1 pr-3">
                          <div className="flex items-center gap-2 mb-0.5">
                            <h3 className="font-bold text-foreground text-sm">{dish.name}</h3>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${dish.isVeg ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}>
                              {dish.isVeg ? "VEG" : "NON"}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">{dish.cuisine} • {dish.complexity}</p>
                        </div>
                        <div
                          className={`h-6 w-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                            isSelected ? "bg-primary border-primary" : "border-muted-foreground"
                          }`}
                        >
                          {isSelected && <Plus className="h-3.5 w-3.5 text-white rotate-45" />}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              {selectedDishes.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-3 bg-primary/10 rounded-xl text-sm font-medium text-primary"
                >
                  {selectedDishes.length} dish{selectedDishes.length > 1 ? "es" : ""} selected
                  {detectedComplexity && ` • ${detectedComplexity} tier`}
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 2 — Duration */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1">
              <h2 className="text-2xl font-black mb-1">How much time?</h2>
              <p className="text-muted-foreground text-sm mb-5">Choose based on portions needed.</p>

              <div className="space-y-3">
                {DURATION_OPTIONS.map((opt) => (
                  <motion.div
                    key={opt.value}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setDuration(opt.value)}
                    data-testid={`duration-${opt.value}`}
                    className={`p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                      duration === opt.value ? "border-primary bg-primary/5" : "border-border bg-card"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-black">{opt.label}</h3>
                      {previewPrice && duration === opt.value && (
                        <span className="text-primary font-black text-lg">Rs.{PRICING[detectedComplexity]?.[opt.value]}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Users className="h-4 w-4" />
                        {opt.hint}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        {opt.value}hr session
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {duration && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-3 bg-muted rounded-xl text-sm text-muted-foreground">
                  <Info className="h-4 w-4 inline mr-2" />
                  {detectedComplexity} complexity dishes • Rs.{PRICING[detectedComplexity]?.[duration]} cooking charge
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 3 — When & Where */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1">
              <h2 className="text-2xl font-black mb-1">When and Where?</h2>
              <p className="text-muted-foreground text-sm mb-5">Confirm timing and customer address.</p>

              <div className="space-y-5">
                <div>
                  <label className="text-sm font-bold mb-2 block">Booking Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setIsInstant(true)}
                      data-testid="timing-instant"
                      className={`p-4 rounded-xl border-2 text-left transition-all ${isInstant ? "border-primary bg-primary/5" : "border-border bg-card"}`}
                    >
                      <Clock className={`h-5 w-5 mb-2 ${isInstant ? "text-primary" : "text-muted-foreground"}`} />
                      <p className="font-bold text-sm">Instant</p>
                      <p className="text-xs text-muted-foreground">Cook in ~20 mins</p>
                      <p className="text-xs text-primary font-bold mt-1">+Rs.30</p>
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setIsInstant(false)}
                      data-testid="timing-schedule"
                      className={`p-4 rounded-xl border-2 text-left transition-all ${!isInstant ? "border-primary bg-primary/5" : "border-border bg-card"}`}
                    >
                      <ChefHat className={`h-5 w-5 mb-2 ${!isInstant ? "text-primary" : "text-muted-foreground"}`} />
                      <p className="font-bold text-sm">Schedule</p>
                      <p className="text-xs text-muted-foreground">Choose a time</p>
                      <p className="text-xs text-green-500 font-bold mt-1">No extra fee</p>
                    </motion.button>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold mb-2 block">Customer Address</label>
                  <Input
                    placeholder="Enter full address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="bg-muted border-none h-12 rounded-xl"
                    data-testid="input-address"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4 — Preferences */}
          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1">
              <h2 className="text-2xl font-black mb-1">Cooking Preferences</h2>
              <p className="text-muted-foreground text-sm mb-5">Any specific instructions for the cook?</p>

              <textarea
                className="w-full h-36 p-4 rounded-xl bg-muted border-none resize-none focus:ring-2 focus:ring-primary outline-none text-sm"
                placeholder="e.g. Less spicy, use less oil, allergic to peanuts, prefer no onion..."
                value={cookingPreferences}
                onChange={(e) => setCookingPreferences(e.target.value)}
                data-testid="input-preferences"
              />

              <div className="mt-4 p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground">
                Optional — you can skip this step
              </div>
            </motion.div>
          )}

          {/* Step 5 — Summary & Confirm */}
          {step === 5 && priceResult && (
            <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1">
              <h2 className="text-2xl font-black mb-5">Booking Summary</h2>

              {/* Price breakdown */}
              <div className="bg-card border border-border rounded-2xl p-5 space-y-3 mb-4">
                <div className="flex justify-between items-center pb-3 border-b border-border">
                  <span className="text-muted-foreground text-sm">Cooking Charge ({duration}hr • {priceResult.complexity})</span>
                  <span className="font-bold">Rs.{priceResult.cookingCharge}</span>
                </div>
                {priceResult.instantFee > 0 && (
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground text-sm">Instant Booking Fee</span>
                    <span className="font-bold">Rs.{priceResult.instantFee}</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-1">
                  <span className="font-black text-base">Total</span>
                  <span className="font-black text-primary text-xl">Rs.{priceResult.total}</span>
                </div>
              </div>

              {/* Payment method */}
              <div className="mb-4">
                <label className="text-sm font-bold mb-2 block">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setPaymentMethod("upi")}
                    data-testid="pay-upi"
                    className={`p-3 rounded-xl border-2 text-center transition-all ${paymentMethod === "upi" ? "border-primary bg-primary/5" : "border-border bg-card"}`}
                  >
                    <p className="font-bold text-sm">UPI</p>
                    <p className="text-[10px] text-muted-foreground font-mono">7483958445@axl</p>
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setPaymentMethod("cod")}
                    data-testid="pay-cod"
                    className={`p-3 rounded-xl border-2 text-center transition-all ${paymentMethod === "cod" ? "border-primary bg-primary/5" : "border-border bg-card"}`}
                  >
                    <p className="font-bold text-sm">Cash on Delivery</p>
                    <p className="text-[10px] text-muted-foreground">Pay when cook arrives</p>
                  </motion.button>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/20 text-primary p-4 rounded-xl text-sm font-medium flex items-start gap-3">
                <Info className="h-5 w-5 shrink-0 mt-0.5" />
                <p>Cook details are revealed after payment confirmation.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer buttons */}
        <div className="mt-6 pt-4">
          {step < 5 ? (
            <Button
              className="w-full h-14 text-base font-bold rounded-xl"
              onClick={handleNext}
              disabled={calculatePriceMutation.isPending}
              data-testid="button-continue"
            >
              {calculatePriceMutation.isPending ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : step === 4 ? (
                "Calculate Price"
              ) : (
                "Continue"
              )}
            </Button>
          ) : (
            <Button
              className="w-full h-14 text-base font-bold rounded-xl"
              onClick={handleConfirm}
              disabled={createBookingMutation.isPending}
              data-testid="button-confirm"
            >
              {createBookingMutation.isPending ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                `Confirm & Pay Rs.${priceResult?.total}`
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
