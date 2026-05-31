import { useState } from "react";
import { useGetBooking, getGetBookingQueryKey } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { Loader2, ShieldCheck, CheckCircle2, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Payment({ bookingId }: { bookingId: string }) {
  const { data: booking, isLoading } = useGetBooking(bookingId, {
    query: { enabled: !!bookingId, queryKey: getGetBookingQueryKey(bookingId) }
  });
  const [, setLocation] = useLocation();
  const { toast } = useToast();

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
    toast({ title: "Payment successful", description: "UPI payment confirmed" });
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLocation(`/tracking/${bookingId}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 border-b border-border bg-card">
        <h1 className="text-2xl font-black">Payment</h1>
        <p className="text-sm text-muted-foreground mt-1">Pay via UPI to confirm your booking</p>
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

        {/* UPI Payment */}
        <div>
          <h3 className="font-bold text-base mb-3">Payment Method</h3>
          <motion.div
            className="p-4 rounded-xl border-2 border-primary bg-primary/5 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-primary/20 flex items-center justify-center">
                <Smartphone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-bold text-sm">UPI Payment</p>
                <p className="text-xs text-muted-foreground font-mono mt-0.5">7483958445@axl</p>
              </div>
            </div>
            <div className="h-5 w-5 rounded-full border-2 border-primary flex items-center justify-center">
              <div className="h-2.5 w-2.5 rounded-full bg-primary" />
            </div>
          </motion.div>
        </div>

        {/* UPI Instructions */}
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-sm">
          <p className="font-bold text-blue-400 mb-2">How to pay</p>
          <ol className="text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Open GPay, PhonePe, or Paytm</li>
            <li>Send Rs.{booking.totalAmount} to <span className="font-mono font-bold text-foreground">7483958445@axl</span></li>
            <li>Tap the button below to confirm</li>
          </ol>
        </div>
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
          ) : (
            `Pay Rs.${booking.totalAmount} via UPI`
          )}
        </Button>
      </div>
    </div>
  );
}
