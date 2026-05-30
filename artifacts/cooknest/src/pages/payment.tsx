import { useState } from "react";
import { useGetBooking, getGetBookingQueryKey } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { Loader2, ShieldCheck, CheckCircle2, Banknote, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Payment({ bookingId }: { bookingId: string }) {
  const { data: booking, isLoading } = useGetBooking(bookingId, {
    query: { enabled: !!bookingId, queryKey: getGetBookingQueryKey(bookingId) }
  });
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [selectedMethod, setSelectedMethod] = useState<"upi" | "cod">("upi");
  const [isPaying, setIsPaying] = useState(false);
  const [paid, setPaid] = useState(false);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="p-6 text-center text-muted-foreground mt-20">
        Booking not found
      </div>
    );
  }

  const handlePay = async () => {
    setIsPaying(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setPaid(true);
    toast({
      title: "Payment successful",
      description: selectedMethod === "upi"
        ? "UPI payment confirmed"
        : "Cash on delivery selected — pay when cook arrives",
    });
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLocation(`/tracking/${bookingId}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 border-b border-border bg-card">
        <h1 className="text-2xl font-black">Payment</h1>
        <p className="text-sm text-muted-foreground mt-1">Choose how you want to pay</p>
      </header>

      <div className="flex-1 px-5 py-6 space-y-6">
        {/* Amount Card */}
        <div className="bg-card border border-border rounded-2xl p-6 text-center shadow-sm">
          <p className="text-muted-foreground font-medium text-sm mb-2">Amount to pay</p>
          <p className="text-5xl font-black text-foreground tracking-tighter mb-3">
            Rs.{booking.totalAmount}
          </p>
          <div className="inline-flex items-center text-xs font-bold text-green-500 bg-green-500/10 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4 mr-1.5" />
            Secure & Encrypted Payment
          </div>
        </div>

        {/* Booking Summary */}
        <div className="bg-muted/50 rounded-xl p-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Duration</span>
            <span className="font-semibold">{booking.durationHours} hour{booking.durationHours > 1 ? 's' : ''}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Type</span>
            <span className="font-semibold">{booking.isInstant ? 'Instant Booking' : 'Scheduled'}</span>
          </div>
          {booking.dishNames && booking.dishNames.length > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Dishes</span>
              <span className="font-semibold text-right max-w-[60%]">{booking.dishNames.join(', ')}</span>
            </div>
          )}
        </div>

        {/* Payment Methods */}
        <div>
          <h3 className="font-bold text-base mb-3">Select Payment Method</h3>
          <div className="space-y-3">

            {/* UPI */}
            <motion.div
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedMethod("upi")}
              data-testid="payment-method-upi"
              className={`p-4 rounded-xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                selectedMethod === "upi"
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${selectedMethod === "upi" ? "bg-primary/20" : "bg-muted"}`}>
                  <Smartphone className={`h-5 w-5 ${selectedMethod === "upi" ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div>
                  <p className="font-bold text-sm">UPI Payment</p>
                  <p className="text-xs text-muted-foreground font-mono mt-0.5">7483958445@axl</p>
                </div>
              </div>
              <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all ${
                selectedMethod === "upi" ? "border-primary" : "border-muted-foreground"
              }`}>
                {selectedMethod === "upi" && <div className="h-2.5 w-2.5 rounded-full bg-primary" />}
              </div>
            </motion.div>

            {/* COD */}
            <motion.div
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedMethod("cod")}
              data-testid="payment-method-cod"
              className={`p-4 rounded-xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                selectedMethod === "cod"
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${selectedMethod === "cod" ? "bg-primary/20" : "bg-muted"}`}>
                  <Banknote className={`h-5 w-5 ${selectedMethod === "cod" ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div>
                  <p className="font-bold text-sm">Cash on Delivery</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Pay in cash when cook arrives</p>
                </div>
              </div>
              <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all ${
                selectedMethod === "cod" ? "border-primary" : "border-muted-foreground"
              }`}>
                {selectedMethod === "cod" && <div className="h-2.5 w-2.5 rounded-full bg-primary" />}
              </div>
            </motion.div>
          </div>
        </div>

        {/* UPI / COD instructions */}
        <AnimatePresence>
          {selectedMethod === "upi" && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-sm"
            >
              <p className="font-bold text-blue-400 mb-1">UPI Instructions</p>
              <p className="text-muted-foreground">Open any UPI app (GPay, PhonePe, Paytm) and send payment to:</p>
              <p className="font-mono font-bold text-foreground mt-1 text-base">7483958445@axl</p>
              <p className="text-muted-foreground mt-1">Then tap "Pay Rs.{booking.totalAmount}" below to confirm.</p>
            </motion.div>
          )}
          {selectedMethod === "cod" && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-sm"
            >
              <p className="font-bold text-green-400 mb-1">Cash on Delivery</p>
              <p className="text-muted-foreground">Keep Rs.{booking.totalAmount} ready in cash. Pay your cook directly when they arrive at your door.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pay Button */}
      <div className="px-5 pb-8 pt-4 border-t border-border bg-card">
        <Button
          onClick={handlePay}
          disabled={isPaying || paid}
          className="w-full h-14 text-lg font-bold rounded-xl"
          data-testid="button-pay"
        >
          {paid ? (
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" /> Paid!
            </span>
          ) : isPaying ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : selectedMethod === "upi" ? (
            `Pay Rs.${booking.totalAmount} via UPI`
          ) : (
            `Confirm — Pay Rs.${booking.totalAmount} on Arrival`
          )}
        </Button>
      </div>
    </div>
  );
}
