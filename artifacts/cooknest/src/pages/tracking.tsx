import { useState } from "react";
import { useGetBooking, useGetTrackingStatus, getGetBookingQueryKey, getGetTrackingStatusQueryKey } from "@workspace/api-client-react";
import { Loader2, ChefHat, CheckCircle2, Clock, UserCheck, MapPin, Utensils, Star, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const STATUS_STEPS = [
  "assigned",
  "on_the_way",
  "arrived",
  "arrival_confirmed",
  "cooking",
  "completed",
] as const;

type StatusStep = typeof STATUS_STEPS[number];

const STEP_CONFIG: Record<StatusStep, { label: string; desc: string; icon: React.ReactNode }> = {
  assigned: {
    label: "Cook Assigned",
    desc: "A verified cook has accepted your order.",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  on_the_way: {
    label: "On The Way",
    desc: "Cook is traveling to your location.",
    icon: <MapPin className="w-5 h-5" />,
  },
  arrived: {
    label: "Arrived",
    desc: "Cook has reached your location.",
    icon: <ChefHat className="w-5 h-5" />,
  },
  arrival_confirmed: {
    label: "Verified by Customer",
    desc: "Customer confirmed the cook's arrival.",
    icon: <UserCheck className="w-5 h-5" />,
  },
  cooking: {
    label: "Cooking",
    desc: "Preparing fresh food in your kitchen.",
    icon: <Utensils className="w-5 h-5" />,
  },
  completed: {
    label: "Completed",
    desc: "Enjoy your meal!",
    icon: <Star className="w-5 h-5" />,
  },
};

export default function Tracking({ bookingId }: { bookingId: string }) {
  const { toast } = useToast();
  const [verifying, setVerifying] = useState(false);
  const [localStatus, setLocalStatus] = useState<StatusStep | null>(null);

  const { data: booking, isLoading: loadingBooking } = useGetBooking(bookingId, {
    query: { enabled: !!bookingId, queryKey: getGetBookingQueryKey(bookingId) },
  });

  const { data: tracking, isLoading: loadingTracking } = useGetTrackingStatus(bookingId, {
    query: { enabled: !!bookingId, refetchInterval: 5000, queryKey: getGetTrackingStatusQueryKey(bookingId) },
  });

  if (loadingBooking || loadingTracking) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!booking || !tracking) {
    return (
      <div className="p-6 text-center text-muted-foreground mt-20">
        Tracking info not available
      </div>
    );
  }

  // Merge local status override (for optimistic verification)
  const currentStatus = (localStatus ?? tracking.status) as StatusStep;
  const currentIndex = STATUS_STEPS.indexOf(currentStatus);

  const handleVerifyArrival = async () => {
    setVerifying(true);
    // Simulate API call to confirm arrival
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLocalStatus("arrival_confirmed");
    toast({
      title: "Arrival Verified",
      description: "Cook's arrival has been confirmed. Cooking will begin shortly.",
    });
    setVerifying(false);
    // After short delay, move to cooking
    setTimeout(() => setLocalStatus("cooking"), 2500);
  };

  const showVerifyButton = currentStatus === "arrived" && !verifying;
  const isCompleted = currentStatus === "completed";

  // Build status label for hero
  const heroLabel = STEP_CONFIG[currentStatus]?.label ?? currentStatus.replace(/_/g, " ");

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Map / Hero area */}
      <div className="h-[38vh] bg-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950" />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "linear-gradient(#FF6B00 1px, transparent 1px), linear-gradient(90deg, #FF6B00 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Pulsing cook dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <motion.div
              animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 rounded-full bg-primary"
            />
            <div className="h-14 w-14 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/40 relative z-10">
              <ChefHat className="h-7 w-7 text-white" />
            </div>
          </div>
        </div>
        {/* Gradient fade to page */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        {/* ETA badge */}
        {tracking.eta && (
          <div className="absolute top-5 left-5 bg-background/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center shadow-lg">
            <Clock className="w-4 h-4 text-primary mr-2" />
            <span className="font-bold text-sm">ETA: {tracking.eta}</span>
          </div>
        )}
      </div>

      {/* Content panel */}
      <div className="flex-1 bg-background px-5 -mt-6 rounded-t-3xl relative z-10 pt-6 pb-24">
        {/* Status headline */}
        <motion.div
          key={currentStatus}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <p className="text-xs text-primary font-bold uppercase tracking-widest mb-1">Live Status</p>
          <h2 className="text-2xl font-black tracking-tight">{heroLabel}</h2>
        </motion.div>

        {/* Cook card — only visible after assignment */}
        {currentIndex >= STATUS_STEPS.indexOf("assigned") && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border p-4 rounded-2xl mb-6 flex items-center gap-4 shadow-sm"
          >
            <div className="h-14 w-14 rounded-full overflow-hidden bg-muted shrink-0 flex items-center justify-center">
              {tracking.cookPhoto ? (
                <img src={tracking.cookPhoto} alt={tracking.cookName ?? "Cook"} className="h-full w-full object-cover" />
              ) : (
                <ChefHat className="h-7 w-7 text-muted-foreground" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-base">{tracking.cookName ?? "Assigning Cook..."}</h3>
              {tracking.cookName && (
                <p className="text-sm text-muted-foreground">Verified Home Cook</p>
              )}
            </div>
            {tracking.cookName && (
              <div className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                <Star className="h-4 w-4 fill-amber-400" />
                4.9
              </div>
            )}
          </motion.div>
        )}

        {/* Verify Arrival Button — shown when cook has arrived */}
        <AnimatePresence>
          {currentStatus === "arrived" && (
            <motion.div
              key="verify-btn"
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -8 }}
              className="mb-6"
            >
              <div className="bg-primary/10 border border-primary/30 rounded-2xl p-4 mb-3">
                <p className="text-sm font-bold text-primary mb-1">Cook has arrived at your location</p>
                <p className="text-xs text-muted-foreground">Please confirm that your cook has arrived to begin the cooking session.</p>
              </div>
              <Button
                onClick={handleVerifyArrival}
                disabled={verifying}
                className="w-full h-14 text-base font-bold rounded-xl"
                data-testid="button-verify-arrival"
              >
                {verifying ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Verifying...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <UserCheck className="h-5 w-5" />
                    Verify Arrival
                  </span>
                )}
              </Button>
              <button
                className="w-full text-sm text-muted-foreground mt-3 py-2"
                data-testid="button-not-arrived"
              >
                Cook has not arrived yet
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cooking timer */}
        <AnimatePresence>
          {currentStatus === "cooking" && (
            <motion.div
              key="timer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-primary/10 border border-primary/20 rounded-2xl p-4 mb-6 flex items-center gap-3"
            >
              <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center shrink-0">
                <Utensils className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-sm">Cooking in Progress</p>
                <p className="text-xs text-muted-foreground">Your cook is preparing fresh food</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Completion card */}
        <AnimatePresence>
          {isCompleted && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-500/10 border border-green-500/20 rounded-2xl p-5 mb-6 text-center"
            >
              <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-2" />
              <h3 className="font-black text-lg text-green-500">Enjoy Your Meal!</h3>
              <p className="text-sm text-muted-foreground mt-1">Rate your experience below</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Timeline */}
        <div className="space-y-0">
          {STATUS_STEPS.map((step, idx) => {
            const config = STEP_CONFIG[step];
            const stepIndex = STATUS_STEPS.indexOf(step);
            const isDone = stepIndex < currentIndex;
            const isCurrent = stepIndex === currentIndex;
            const isPending = stepIndex > currentIndex;
            const isLast = idx === STATUS_STEPS.length - 1;

            return (
              <div key={step} className="flex gap-4">
                {/* Timeline column */}
                <div className="flex flex-col items-center">
                  <motion.div
                    key={`${step}-${isCurrent}-${isDone}`}
                    initial={false}
                    animate={{
                      backgroundColor: isDone
                        ? "hsl(var(--primary))"
                        : isCurrent
                        ? "hsl(var(--primary))"
                        : "hsl(var(--muted))",
                    }}
                    transition={{ duration: 0.4 }}
                    className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 z-10 border-2 ${
                      isDone
                        ? "border-primary/30 text-primary-foreground"
                        : isCurrent
                        ? "border-primary/30 text-primary-foreground"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      {isDone ? (
                        <motion.div key="done" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        </motion.div>
                      ) : isCurrent ? (
                        <motion.div key="current" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                          <div className="text-white">{config.icon}</div>
                        </motion.div>
                      ) : (
                        <motion.div key="pending" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                          <div className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                  {!isLast && (
                    <div className={`w-0.5 flex-1 min-h-[24px] my-1 rounded-full transition-colors duration-500 ${isDone ? "bg-primary/60" : "bg-border"}`} />
                  )}
                </div>

                {/* Step content */}
                <div className={`pb-5 pt-1.5 flex-1 ${isLast ? "pb-2" : ""}`}>
                  <motion.div
                    animate={{ opacity: isPending ? 0.45 : 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h4
                      className={`font-bold text-sm leading-tight ${
                        isCurrent ? "text-primary" : isDone ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {config.label}
                      {/* Verification badge on arrival_confirmed when done */}
                      {step === "arrival_confirmed" && isDone && (
                        <span className="ml-2 text-[10px] bg-green-500/15 text-green-500 px-2 py-0.5 rounded-full font-bold inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" /> Verified
                        </span>
                      )}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{config.desc}</p>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
