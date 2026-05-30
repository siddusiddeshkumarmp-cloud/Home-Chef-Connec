import { useGetBooking } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { Loader2, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Payment({ bookingId }: { bookingId: string }) {
  const { data: booking, isLoading } = useGetBooking(bookingId, {
    query: { enabled: !!bookingId, queryKey: ['booking', bookingId] }
  });
  const [, setLocation] = useLocation();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!booking) return <div className="p-6">Booking not found</div>;

  const handleSimulatePayment = () => {
    // In a real app, this would integrate with Razorpay/Stripe
    // For now, we simulate a successful payment and redirect to tracking
    setLocation(`/tracking/${bookingId}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background p-6">
      <h1 className="text-2xl font-black mb-6 mt-4">Payment</h1>
      
      <div className="bg-card border border-border rounded-2xl p-6 mb-8 text-center shadow-lg">
        <p className="text-muted-foreground font-medium mb-2">Amount to pay</p>
        <p className="text-5xl font-black text-foreground tracking-tighter mb-4">₹{booking.totalAmount}</p>
        <div className="inline-flex items-center text-xs font-bold text-green-500 bg-green-500/10 px-3 py-1 rounded-full">
          <ShieldCheck className="w-4 h-4 mr-1" /> Secure Payment
        </div>
      </div>

      <div className="space-y-4 mb-auto">
        <h3 className="font-bold text-lg">Select Method</h3>
        
        <div className="p-4 rounded-xl border-2 border-primary bg-primary/5 flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary font-black text-xs">
              UPI
            </div>
            <div>
              <p className="font-bold">UPI Payment</p>
              <p className="text-xs text-muted-foreground">7483958445@axl</p>
            </div>
          </div>
          <CheckCircle2 className="text-primary h-6 w-6" />
        </div>

        <div className="p-4 rounded-xl border border-border bg-card flex items-center justify-between cursor-pointer opacity-50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-muted rounded-lg flex items-center justify-center font-bold text-xs">
              COD
            </div>
            <div>
              <p className="font-bold">Cash on Delivery</p>
              <p className="text-xs text-muted-foreground">Pay when cook arrives</p>
            </div>
          </div>
        </div>
      </div>

      <Button onClick={handleSimulatePayment} className="w-full h-14 text-lg font-bold rounded-xl mt-8">
        Pay ₹{booking.totalAmount}
      </Button>
    </div>
  );
}
