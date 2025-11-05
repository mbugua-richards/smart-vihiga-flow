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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { ChartContainer } from "@/components/ui/chart";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, Legend
} from "recharts";

const Index = () => {
  const [activeView, setActiveView] = useState("overview");
  const [session, setSession] = useState<Session | null>(null);
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      if (!session) navigate("/auth");
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) navigate("/auth");
    });
    return () => subscription.unsubscribe();
  }, [navigate]);
  if (!session) { return null; }

  // Metric data logic and mock trend arrays
  const getBinsColor = n => n >= 40 ? "green" : n >= 20 ? "yellow" : "red";
  const getEfficiencyColor = n => n >= 90 ? "green" : n >= 60 ? "yellow" : "red";
  const getFuelEfficiencyColor = n => n >= 8 ? "green" : n >= 6 ? "yellow" : "red";
  const getSavingsColor = n => n >= 8000 ? "green" : n >= 4000 ? "yellow" : "red";

  const binsServed = mockPerformanceMetrics.bins_served;
  const collectionEff = Number(mockPerformanceMetrics.collection_efficiency.replace("%", ""));
  const fuelEff = parseFloat(mockPerformanceMetrics.fuel_efficiency);
  const costSavings = mockPerformanceMetrics.cost_savings_kes;

  const binsTrend = "+12% from yesterday";
  const effTrend = "+5% this week";
  const fuelTrend = "Optimal";
  const savingsTrend = "+18% this month";

  // Dummy trend/week data
  const binsServicedData = [
    { day: "Mon", bins: 37 },
    { day: "Tue", bins: 42 },
    { day: "Wed", bins: 41 },
    { day: "Thu", bins: 39 },
    { day: "Fri", bins: 45 },
    { day: "Sat", bins: 44 },
    { day: "Sun", bins: binsServed },
  ];
  const collectionEffData = [
    { day: "Mon", pct: 89 },
    { day: "Tue", pct: 91 },
    { day: "Wed", pct: 90 },
    { day: "Thu", pct: 92 },
    { day: "Fri", pct: 93 },
    { day: "Sat", pct: 91 },
    { day: "Sun", pct: collectionEff },
  ];
  const fuelEffData = [
    { day: "Mon", km: 57, litres: 7, cost: 1150 },
    { day: "Tue", km: 62, litres: 7.4, cost: 1220 },
    { day: "Wed", km: 61, litres: 7.6, cost: 1250 },
    { day: "Thu", km: 67, litres: 8.2, cost: 1335 },
    { day: "Fri", km: 70, litres: 8.5, cost: 1390 },
    { day: "Sat", km: 64, litres: 8.1, cost: 1300 },
    { day: "Sun", km: 72, litres: 8.6, cost: 1450 },
  ];
  const costSavingsData = [
    { week: "W1", savings: 3200 },
    { week: "W2", savings: 5100 },
    { week: "W3", savings: 7300 },
    { week: "W4", savings: costSavings },
  ];
  const latestTruckTrips = [
    { truck: "TRUCK_001", route: "ROUTE_20240115", km: 36, litres: 4.1, cost: 700 },
    { truck: "TRUCK_002", route: "ROUTE_20240116", km: 23, litres: 3.2, cost: 490 },
    { truck: "TRUCK_003", route: "ROUTE_20240116B", km: 32, litres: 4.0, cost: 670 },
  ];

  const metricDetails = {
    "Bins Serviced Today": {
      value: binsServed,
      trend: binsTrend,
      desc: "Total number of bins collected by municipality team today.",
      color: getBinsColor(binsServed),
      icon: Trash2,
      chart: (
        <ResponsiveContainer width="99%" height={180}>
          <LineChart data={binsServicedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="bins" stroke="#22c55e" strokeWidth={3} dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      ),
    },
    "Collection Efficiency": {
      value: collectionEff,
      trend: effTrend,
      desc: "% of scheduled collections that were successfully made.",
      color: getEfficiencyColor(collectionEff),
      icon: TrendingUp,
      chart: (
        <ResponsiveContainer width="99%" height={180}>
          <LineChart data={collectionEffData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis domain={[85, 100]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="pct" stroke="#3b82f6" strokeWidth={3} dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      ),
    },
    "Fuel Efficiency": {
      value: fuelEff,
      trend: fuelTrend,
      desc: "Km/L across all trucks. Lower cost and emissions means better ops.",
      color: getFuelEfficiencyColor(fuelEff),
      icon: Fuel,
      chart: (
        <ResponsiveContainer width="99%" height={180}>
          <BarChart data={fuelEffData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis yAxisId="left" orientation="left" label={{ value: "KM" }} />
            <YAxis yAxisId="right" orientation="right" label={{ value: "LITRES", angle: 270, position: "insideRight"}} hide={true} />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="km" fill="#3b82f6" name="Km Driven" radius={[8,8,0,0]} />
            <Bar yAxisId="right" dataKey="litres" fill="#f59e0b" name="Litres Used" radius={[8,8,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      ),
      table: (
        <table className="w-full mt-2 text-sm border rounded-xl overflow-hidden"><thead><tr className="bg-muted"><th className="p-2">Truck</th><th className="p-2">Route</th><th className="p-2">KM</th><th className="p-2">Litres</th><th className="p-2">Cost (KES)</th></tr></thead><tbody>
          {latestTruckTrips.map(({ truck, route, km, litres, cost }) => (
            <tr key={route} className="even:bg-muted/20">
              <td className="p-2 font-medium">{truck}</td>
              <td className="p-2">{route}</td>
              <td className="p-2">{km}</td>
              <td className="p-2">{litres}</td>
              <td className="p-2">{cost}</td>
            </tr>
          ))}
        </tbody></table>
      )
    },
    "Cost Savings": {
      value: costSavings,
      trend: savingsTrend,
      desc: "KES saved vs baseline, through optimized routes & efficiency.",
      color: getSavingsColor(costSavings),
      icon: DollarSign,
      chart: (
        <ResponsiveContainer width="99%" height={180}>
          <AreaChart data={costSavingsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="savings" stroke="#10b981" fill="#bbf7d0" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      ),
    },
  };

  const modalMetric = selectedMetric ? metricDetails[selectedMetric] : null;

  const renderContent = () => {
    switch (activeView) {
      case "overview":
        return (
          <>
            {/* Metric Details Modal */}
            <Dialog open={!!selectedMetric} onOpenChange={open => { if (!open) setSelectedMetric(null); }}>
              <DialogContent className="max-w-2xl w-full z-50">
                <DialogHeader>
                  <DialogTitle>{selectedMetric}</DialogTitle>
                  <DialogDescription>{modalMetric?.desc ?? ""}</DialogDescription>
                </DialogHeader>
                <div className="flex flex-col items-center justify-center text-center">
                  {/* CHART SECTION */}
                  <div className="w-full h-52 mb-4">{modalMetric?.chart}</div>
                  {/* TABLE FOR FUEL */}
                  {selectedMetric === "Fuel Efficiency" && (
                    <div className="w-full mt-2">{modalMetric.table}</div>
                  )}
                  <div className={`my-2 text-3xl font-extrabold tracking-tight text-${modalMetric?.color}-500`}> 
                    {modalMetric?.value}
                  </div>
                  <span className="text-sm italic text-muted-foreground">{modalMetric?.trend}</span>
                </div>
                {/* Removed extra DialogClose/button here to avoid double close buttons */}
              </DialogContent>
            </Dialog>

            {/* Metrics Row (always on top, separate from map) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 z-20 relative">
              <MetricCard
                title="Bins Serviced Today"
                value={binsServed}
                icon={Trash2}
                trend={binsTrend}
                trendUp={true}
                color={getBinsColor(binsServed)}
                onClick={() => setSelectedMetric("Bins Serviced Today")}
              />
              <MetricCard
                title="Collection Efficiency"
                value={collectionEff}
                icon={TrendingUp}
                trend={effTrend}
                trendUp={true}
                color={getEfficiencyColor(collectionEff)}
                onClick={() => setSelectedMetric("Collection Efficiency")}
              />
              <MetricCard
                title="Fuel Efficiency"
                value={fuelEff}
                icon={Fuel}
                trend={fuelTrend}
                trendUp={true}
                color={getFuelEfficiencyColor(fuelEff)}
                onClick={() => setSelectedMetric("Fuel Efficiency")}
              />
              <MetricCard
                title="Cost Savings"
                value={costSavings}
                icon={DollarSign}
                trend={savingsTrend}
                trendUp={true}
                color={getSavingsColor(costSavings)}
                onClick={() => setSelectedMetric("Cost Savings")}
              />
            </div>
            {/* Map+Alerts Section (below) */}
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
          </>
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
