"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Cog,
  Receipt,
  Users,
  Wallet,
  Settings,
  Warehouse,
  BarChart3,
  Landmark,
  Tags,
  Wrench,
  ChevronRight,
} from "lucide-react";

const navGroups = [
  {
    label: "Overview",
    items: [
      { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
      { href: "/reports", icon: BarChart3, label: "Warbixinta" },
    ],
  },
  {
    label: "Alaabta",
    items: [
      { href: "/products", icon: Cog, label: "Products" },
      { href: "/inventory", icon: Warehouse, label: "Inventory" },
      { href: "/categories", icon: Tags, label: "Categories" },
    ],
  },
  {
    label: "Ganacsiga",
    items: [
      { href: "/sales", icon: Receipt, label: "Sales" },
      { href: "/customers", icon: Users, label: "Customers" },
    ],
  },
  {
    label: "Deymaha",
    items: [
      { href: "/credit", icon: Wallet, label: "Deynta Macaamiisha" },
      { href: "/business-debts", icon: Landmark, label: "Deynta Meheradda" },
    ],
  },
  {
    label: "Nidaamka",
    items: [
      { href: "/settings", icon: Settings, label: "Settings" },
    ],
  },
];

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function Sidebar() {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function checkRole() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from("profiles").select("role").eq("id", user.id).single();
        if (data?.role === 'admin') setIsAdmin(true);
      }
    }
    checkRole();
  }, [supabase]);

  // Filter groups based on role
  const filteredNavGroups = navGroups.map(group => {
    let filteredItems = group.items;
    
    // Hide specific routes from non-admins
    if (!isAdmin) {
      filteredItems = group.items.filter(item => 
        !['/reports', '/business-debts', '/settings'].includes(item.href)
      );
    }
    
    return { ...group, items: filteredItems };
  }).filter(group => group.items.length > 0);

  return (
    <div className="flex h-full w-64 flex-col sidebar-gradient text-white border-r border-white/5">
      {/* Logo */}
      <div className="flex h-16 items-center px-5 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/30">
            <Wrench className="h-4.5 w-4.5 text-emerald-950" strokeWidth={2.5} />
          </div>
          <div>
            <div className="text-[15px] font-bold text-white leading-none tracking-tight">Dhako</div>
            <div className="text-[10px] text-amber-400/90 mt-0.5 font-medium tracking-wide uppercase">Spare Parts</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
        {filteredNavGroups.map((group) => (
          <div key={group.label}>
            <div className="px-3 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-emerald-300/70">
                {group.label}
              </span>
            </div>
            <nav className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative",
                      isActive
                        ? "bg-amber-400/15 text-amber-300 border border-amber-400/30"
                        : "text-emerald-100/75 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <item.icon
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors",
                        isActive ? "text-amber-300" : "text-emerald-300/70 group-hover:text-white"
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                    {isActive && (
                      <ChevronRight className="h-3 w-3 ml-auto text-amber-300/80" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-white/10 shrink-0">
        <div className="flex items-center gap-2.5 px-1">
          <div className="w-7 h-7 rounded-full bg-amber-400 flex items-center justify-center text-xs font-bold text-emerald-950">
            D
          </div>
          <div>
            <div className="text-xs font-medium text-emerald-100">Dhako System</div>
            <div className="text-[10px] text-emerald-300/70">© {new Date().getFullYear()}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
