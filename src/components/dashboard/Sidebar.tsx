import { LayoutDashboard, Map, Route, Recycle, BarChart3, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const menuItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "map", label: "Live Map", icon: Map },
  { id: "routes", label: "Routes", icon: Route },
  { id: "recycling", label: "Recycling", icon: Recycle },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

export const Sidebar = ({ activeView, onViewChange }: SidebarProps) => {
  return (
    <div className="h-full bg-sidebar text-sidebar-foreground flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-bold">Vihiga Waste</h1>
        <p className="text-sm text-sidebar-foreground/80 mt-1">Smart Monitoring</p>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onViewChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  activeView === item.id
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    : "hover:bg-sidebar-accent/50 text-sidebar-foreground/90 hover:text-sidebar-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-sidebar-border space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-sidebar-accent/50 text-sidebar-foreground/90 hover:text-sidebar-foreground transition-colors">
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </button>
        <LogoutButton />
      </div>
    </div>
  );
};

function LogoutButton() {
  const [loading, setLoading] = useState(false);
  const handleLogout = async () => {
    setLoading(true);
    await supabase.auth.signOut();
    setLoading(false);
  };
  return (
    <button
      className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-destructive border border-destructive/30 hover:bg-destructive/10 disabled:opacity-60 disabled:pointer-events-none mt-2"
      onClick={handleLogout}
      disabled={loading}
      type="button"
    >
      <LogOut className="h-5 w-5" />
      <span>Logout</span>
    </button>
  );
}
