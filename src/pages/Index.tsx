import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { AlertCard } from "@/components/dashboard/AlertCard";
import { WasteMap } from "@/components/dashboard/WasteMap";
import { RoutePanel } from "@/components/dashboard/RoutePanel";
import { RecyclingHub } from "@/components/dashboard/RecyclingHub";
import {
  mockBins,
  mockAlerts,
  mockRoutes,
  mockRecyclingOpportunities,
  mockPerformanceMetrics,
} from "@/data/mockData";
import { Trash2, TrendingUp, Fuel, DollarSign, Bell } from "lucide-react";

const Index = () => {
  const [activeView, setActiveView] = useState("overview");
  const [session, setSession] = useState<Session | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        if (!session) {
          navigate("/auth");
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  if (!session) {
    return null;
  }

  const renderContent = () => {
    switch (activeView) {
      case "overview":
        return (
          <div className="space-y-6">
            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Bins Serviced Today"
                value={mockPerformanceMetrics.bins_served}
                icon={Trash2}
                trend="+12% from yesterday"
                trendUp
              />
              <MetricCard
                title="Collection Efficiency"
                value={mockPerformanceMetrics.collection_efficiency}
                icon={TrendingUp}
                trend="+5% this week"
                trendUp
              />
              <MetricCard
                title="Fuel Efficiency"
                value={mockPerformanceMetrics.fuel_efficiency}
                icon={Fuel}
                trend="Optimal"
                trendUp
              />
              <MetricCard
                title="Cost Savings"
                value={`KES ${mockPerformanceMetrics.cost_savings_kes.toLocaleString()}`}
                icon={DollarSign}
                trend="+18% this month"
                trendUp
              />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Map */}
              <div className="lg:col-span-2 h-[500px]">
                <WasteMap bins={mockBins} />
              </div>

              {/* Alerts */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-bold">Active Alerts</h2>
                  <span className="px-2 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-medium">
                    {mockAlerts.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {mockAlerts.map((alert) => (
                    <AlertCard key={alert.id} alert={alert} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "map":
        return (
          <div className="h-[calc(100vh-8rem)]">
            <h2 className="text-2xl font-bold mb-4">Live Bin Status Map</h2>
            <WasteMap bins={mockBins} />
          </div>
        );

      case "routes":
        return (
          <div>
            <RoutePanel routes={mockRoutes} />
          </div>
        );

      case "recycling":
        return (
          <div>
            <RecyclingHub opportunities={mockRecyclingOpportunities} />
          </div>
        );

      case "analytics":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Performance Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <MetricCard
                title="Total Waste Collected"
                value={`${mockPerformanceMetrics.total_waste_collected_kg} kg`}
                icon={Trash2}
              />
              <MetricCard
                title="Average Fill Level"
                value="67%"
                icon={TrendingUp}
              />
              <MetricCard
                title="Active Bins"
                value={mockBins.length}
                icon={Trash2}
              />
            </div>
            <div className="metric-card">
              <p className="text-muted-foreground">
                Detailed charts and analytics coming soon...
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="w-64 flex-shrink-0">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
      </div>
      <main className="flex-1 overflow-auto bg-background">
        <div className="p-8">{renderContent()}</div>
      </main>
    </div>
  );
};

export default Index;
