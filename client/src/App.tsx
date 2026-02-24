import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout/Layout";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import Home from "@/pages/Home";
import Storitve from "@/pages/Storitve";
import ServiceDetail from "@/pages/ServiceDetail";
import Osebje from "@/pages/Osebje";
import DelovniCas from "@/pages/DelovniCas";
import Novice from "@/pages/Novice";
import NoviceDetail from "@/pages/NoviceDetail";
import Kontakt from "@/pages/Kontakt";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/storitve" component={Storitve} />
        <Route path="/storitve/:id" component={ServiceDetail} />
        <Route path="/osebje" component={Osebje} />
        <Route path="/delovni-cas" component={DelovniCas} />
        <Route path="/novice" component={Novice} />
        <Route path="/novice/:id" component={NoviceDetail} />
        <Route path="/kontakt" component={Kontakt} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
