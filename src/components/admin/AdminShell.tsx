"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, CalendarCheck, MessageSquare,
  UtensilsCrossed, Images, LogOut, Menu, X, ChevronRight
} from "lucide-react";
const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/reservations", label: "Reservierungen", icon: CalendarCheck },
  { href: "/admin/messages", label: "Nachrichten", icon: MessageSquare },
  { href: "/admin/menu", label: "Speisekarte", icon: UtensilsCrossed },
  { href: "/admin/gallery", label: "Galerie", icon: Images },
];

export default function AdminShell({ children, userEmail }: { children: React.ReactNode; userEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.replace("/admin/login");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="text-[#c8973e] text-xl font-bold" style={{ fontFamily: "Georgia, serif" }}>
          Café Sonne
        </div>
        <div className="text-white/40 text-xs tracking-widest mt-0.5">Admin Panel</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                active
                  ? "bg-[#c8973e] text-white shadow-md"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              <Icon size={18} />
              {item.label}
              {active && <ChevronRight size={14} className="ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-8 h-8 rounded-full bg-[#c8973e] flex items-center justify-center text-white text-xs font-bold shrink-0">
            {userEmail[0].toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-white/80 text-xs font-medium truncate">{userEmail}</p>
          </div>
        </div>
        <button type="button" onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/10 transition-all mt-1">
          <LogOut size={16} />
          Abmelden
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-60 flex-col bg-[#1e3a2a] shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-60 bg-[#1e3a2a] flex flex-col">
            <SidebarContent />
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 shrink-0">
          <button type="button" onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-gray-500 hover:text-gray-800">
            <Menu size={22} />
          </button>
          <div className="flex-1">
            <h1 className="text-sm font-semibold text-gray-800">
              {navItems.find((n) => n.href === pathname)?.label ?? "Admin"}
            </h1>
          </div>
          <Link href="/" target="_blank"
            className="text-xs text-[#2d5a3d] hover:underline font-medium">
            Website ansehen →
          </Link>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
