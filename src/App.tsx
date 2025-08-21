import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { Login } from "@/components/Login";
import { Home } from "@/components/Home";
import { Dashboard } from "@/components/Dashboard";

import { Opportunities } from "@/pages/Opportunities";
import { OpportunityDetails } from "@/components/OpportunityDetails";
import OpportunitySummary from "@/components/OpportunitySummary";
import { InvestmentTargets } from "@/components/InvestmentTargets";
import { SniffTestReview } from "@/components/SniffTestReview";
import { ApprovalInterface } from "@/components/ApprovalInterface";
import OpportunityPrescreeningEditor from "@/components/OpportunityPrescreeningEditor";
import InvestmentMemoEditor from "@/components/InvestmentMemoEditor";
import { DocumentManagement } from "@/components/DocumentManagement";
import { DocumentManagementEnhanced } from "@/components/DocumentManagementEnhanced";
import { MoMManagement } from "@/components/MoMManagement";
import { ClientRequests } from "@/components/ClientRequests";
import { TasksAndRequests } from "@/components/TasksAndRequests";

import { Settings } from "@/components/Settings";
import { AssetManagerManagement } from "@/components/AssetManagerManagement";
import { CommunicationCenter } from "@/components/CommunicationCenter";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  return isLoggedIn ? <>{children}</> : <Navigate to="/login" replace />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />
          <Route path="/" element={
            <ProtectedRoute>
              <Index />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="opportunities" element={<Opportunities />} />
            <Route path="opportunities/:id" element={<OpportunitySummary />} />
            <Route path="opportunities/:id/details" element={<OpportunityDetails />} />
            <Route path="opportunities/:id/activity" element={<OpportunityDetails />} />
            <Route path="opportunities/:id/prescreening" element={<OpportunityPrescreeningEditor />} />
            <Route path="opportunities/:id/memo" element={<InvestmentMemoEditor />} />
            <Route path="investment-targets" element={<InvestmentTargets />} />
            <Route path="sniff-test/:id" element={<SniffTestReview />} />
            <Route path="approval/:id" element={<ApprovalInterface />} />
            <Route path="documents" element={<DocumentManagement />} />
            <Route path="documents-enhanced" element={<DocumentManagementEnhanced />} />
            <Route path="mom-management" element={<MoMManagement />} />
            <Route path="to-do" element={<TasksAndRequests />} />
            <Route path="client-requests" element={<TasksAndRequests />} />
            <Route path="tasks" element={<TasksAndRequests />} />
            
            <Route path="communications" element={<CommunicationCenter />} />
            <Route path="asset-managers" element={<AssetManagerManagement />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
