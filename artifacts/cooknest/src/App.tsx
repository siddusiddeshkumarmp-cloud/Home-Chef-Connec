import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Login from "@/pages/login";
import Home from "@/pages/home";
import Book from "@/pages/book";
import Payment from "@/pages/payment";
import Tracking from "@/pages/tracking";
import Profile from "@/pages/profile";
import Subscriptions from "@/pages/subscriptions";
import AppLayout from "@/components/layout/AppLayout";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/home">
        <AppLayout>
          <Home />
        </AppLayout>
      </Route>
      <Route path="/book">
        <AppLayout>
          <Book />
        </AppLayout>
      </Route>
      <Route path="/payment/:bookingId">
        {(params) => (
          <AppLayout>
            <Payment bookingId={params.bookingId} />
          </AppLayout>
        )}
      </Route>
      <Route path="/tracking/:bookingId">
        {(params) => (
          <AppLayout>
            <Tracking bookingId={params.bookingId} />
          </AppLayout>
        )}
      </Route>
      <Route path="/profile">
        <AppLayout>
          <Profile />
        </AppLayout>
      </Route>
      <Route path="/subscriptions">
        <AppLayout>
          <Subscriptions />
        </AppLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <div className="max-w-mobile min-h-[100dvh]">
              <Router />
            </div>
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
