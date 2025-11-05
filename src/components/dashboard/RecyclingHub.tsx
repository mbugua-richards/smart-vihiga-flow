import { RecyclingOpportunity } from "@/data/mockData";
import { Recycle, Phone, Calendar, Scale } from "lucide-react";

interface RecyclingHubProps {
  opportunities: RecyclingOpportunity[];
}

export const RecyclingHub = ({ opportunities }: RecyclingHubProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg eco-gradient">
          <Recycle className="h-6 w-6 text-white" />
        </div>
        <h2 className="text-xl font-bold">Circular Economy Marketplace</h2>
      </div>

      <div className="grid gap-4">
        {opportunities.map((opportunity) => (
          <div key={opportunity.opportunity_id} className="metric-card">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{opportunity.material_type}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    ID: {opportunity.opportunity_id}
                  </p>
                </div>
                <div className="status-badge-normal">
                  Available
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <Scale className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Quantity</p>
                    <p className="text-sm font-medium">{opportunity.estimated_quantity_kg} kg</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Deadline</p>
                    <p className="text-sm font-medium">
                      {new Date(opportunity.collection_deadline).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <p className="text-sm font-medium text-primary">
                  {opportunity.recycler_contact}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
