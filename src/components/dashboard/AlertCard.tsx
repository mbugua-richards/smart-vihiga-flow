import { AlertCircle, Battery, Trash2, MapPin } from "lucide-react";
import { Alert } from "@/data/mockData";

interface AlertCardProps {
  alert: Alert;
}

export const AlertCard = ({ alert }: AlertCardProps) => {
  const getIcon = () => {
    switch (alert.type) {
      case "overflow":
        return <Trash2 className="h-5 w-5" />;
      case "battery":
        return <Battery className="h-5 w-5" />;
      case "dumpsite":
        return <MapPin className="h-5 w-5" />;
      default:
        return <AlertCircle className="h-5 w-5" />;
    }
  };

  const getPriorityClass = () => {
    switch (alert.priority) {
      case "high":
        return "status-badge-critical";
      case "medium":
        return "status-badge-warning";
      default:
        return "status-badge-normal";
    }
  };

  return (
    <div className="metric-card hover:border-primary/30">
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${
          alert.priority === "high" 
            ? "bg-destructive/10 text-destructive" 
            : alert.priority === "medium"
            ? "bg-accent/10 text-accent"
            : "bg-primary/10 text-primary"
        }`}>
          {getIcon()}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className={getPriorityClass()}>
              {alert.priority.toUpperCase()}
            </span>
          </div>
          <p className="text-sm text-foreground mt-2">{alert.message}</p>
          {alert.bin_id && (
            <p className="text-xs text-muted-foreground mt-1">Bin ID: {alert.bin_id}</p>
          )}
        </div>
      </div>
    </div>
  );
};
