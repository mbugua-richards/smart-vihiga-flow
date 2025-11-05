import { Route as RouteType } from "@/data/mockData";
import { MapPin, Truck, Clock, TrendingUp } from "lucide-react";

interface RoutePanelProps {
  routes: RouteType[];
}

export const RoutePanel = ({ routes }: RoutePanelProps) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-destructive";
      case "medium":
        return "text-accent";
      default:
        return "text-primary";
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return "status-badge-critical";
      case "medium":
        return "status-badge-warning";
      default:
        return "status-badge-normal";
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Optimized Collection Routes</h2>
      {routes.map((route) => (
        <div key={route.route_id} className="metric-card">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{route.route_id}</h3>
                  <p className="text-sm text-muted-foreground">Driver: {route.driver_id}</p>
                </div>
              </div>
              <span className={getPriorityBadge(route.priority_level)}>
                {route.priority_level.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Distance</p>
                  <p className="text-sm font-medium">{route.total_distance}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="text-sm font-medium">{route.estimated_duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Bins</p>
                  <p className="text-sm font-medium">{route.bins_to_collect.length}</p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-border">
              <p className="text-xs text-muted-foreground mb-2">Collection Sequence:</p>
              <div className="flex flex-wrap gap-2">
                {route.bins_to_collect.map((binId, index) => (
                  <span
                    key={binId}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-muted text-xs font-medium"
                  >
                    {index + 1}. {binId}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
