import { useGetBooking, useGetTrackingStatus } from "@workspace/api-client-react";
import { Loader2, MapPin, ChefHat, CheckCircle2, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function Tracking({ bookingId }: { bookingId: string }) {
  const { data: booking, isLoading: loadingBooking } = useGetBooking(bookingId, {
    query: { enabled: !!bookingId, queryKey: ['booking', bookingId] }
  });
  
  const { data: tracking, isLoading: loadingTracking } = useGetTrackingStatus(bookingId, {
    query: { enabled: !!bookingId, refetchInterval: 5000, queryKey: ['tracking', bookingId] }
  });

  if (loadingBooking || loadingTracking) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!booking || !tracking) return <div className="p-6">Tracking info not available</div>;

  const STATUS_STEPS = [
    'pending', 'assigned', 'on_the_way', 'arrived', 'arrival_confirmed', 'cooking', 'completed'
  ];
  
  const currentIndex = STATUS_STEPS.indexOf(tracking.status);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="h-[40vh] bg-zinc-900 relative">
        {/* Placeholder for map */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/12.8399,77.6770,14/430x400?access_token=pk.eyJ1IjoiYm9ndXMiLCJhIjoiYm9ndXMifQ.bogus')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        <div className="absolute top-6 left-5 right-5 flex justify-between items-center">
          <div className="bg-background/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center shadow-lg">
            <Clock className="w-4 h-4 text-primary mr-2" />
            <span className="font-bold text-sm text-white">ETA: {tracking.eta || 'Calculating...'}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-background px-5 -mt-6 rounded-t-3xl relative z-10 pt-6 pb-20">
        <h2 className="text-2xl font-black mb-6 capitalize tracking-tight">
          {tracking.status.replace(/_/g, ' ')}
        </h2>

        {/* Cook Info */}
        <div className="bg-card border border-border p-4 rounded-2xl mb-8 flex items-center gap-4 shadow-sm">
          <div className="h-14 w-14 rounded-full overflow-hidden bg-muted">
            {tracking.cookPhoto ? (
              <img src={tracking.cookPhoto} alt={tracking.cookName || 'Cook'} className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-muted-foreground"><ChefHat /></div>
            )}
          </div>
          <div>
            <h3 className="font-bold text-lg">{tracking.cookName || 'Assigning Cook...'}</h3>
            {tracking.cookName && <p className="text-sm text-muted-foreground">Expert Home Cook</p>}
          </div>
        </div>

        {/* Status Timeline */}
        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          {[
            { id: 'assigned', label: 'Cook Assigned', desc: 'A verified cook has accepted' },
            { id: 'on_the_way', label: 'On The Way', desc: 'Cook is traveling to your kitchen' },
            { id: 'arrived', label: 'Arrived', desc: 'Cook has reached your location' },
            { id: 'cooking', label: 'Cooking', desc: 'Preparing fresh food' },
            { id: 'completed', label: 'Completed', desc: 'Enjoy your meal!' }
          ].map((step, idx) => {
            const stepIndex = STATUS_STEPS.indexOf(step.id);
            const isCompleted = stepIndex <= currentIndex;
            const isCurrent = stepIndex === currentIndex;
            
            return (
              <div key={step.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 ${isCompleted ? 'bg-primary border-primary/20 text-primary-foreground' : 'bg-card border-border text-muted-foreground'}`}>
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <div className="w-2 h-2 rounded-full bg-current" />}
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-card shadow-sm">
                  <h4 className={`font-bold text-base ${isCurrent ? 'text-primary' : 'text-foreground'}`}>{step.label}</h4>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
