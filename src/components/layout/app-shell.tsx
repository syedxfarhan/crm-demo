"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Menu, Search, X } from "lucide-react";

import { navigationItems } from "@/components/layout/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen text-[#0F172A]">
      <Sidebar />
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-50 bg-[#0F172A]/35 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.aside
              className="h-full w-[286px] bg-[#0F172A] p-4 text-white shadow-2xl"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <div className="mb-6 flex items-center justify-between">
                <BrandMark />
                <Button
                  aria-label="Close navigation"
                  size="icon"
                  variant="ghost"
                  className="text-white hover:bg-white/10 hover:text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <NavigationList onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="lg:pl-[272px] xl:pl-[292px]">
        <TopHeader onMenuClick={() => setMobileOpen(true)} />
        <main className="fine-grid px-4 pb-10 pt-5 sm:px-6 lg:px-8 lg:pt-8">
          <motion.div
            className="mx-auto max-w-[1720px]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[272px] border-r border-white/10 bg-[#0F172A] p-4 text-white lg:block xl:w-[292px]">
      <div className="flex h-full flex-col">
        <BrandMark />
        <div className="mt-8 flex-1 overflow-y-auto pr-1">
          <NavigationList />
        </div>
        <div className="mt-6 rounded-[20px] border border-white/10 bg-white/[0.06] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
            Demo Focus
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Rental-first CRM workflows with polished executive reporting.
          </p>
        </div>
      </div>
    </aside>
  );
}

function BrandMark() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3" aria-label="Interspace dashboard">
      <div className="grid h-11 w-11 place-items-center rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-sm font-bold text-[#F8E7A4]">
        IR
      </div>
      <div>
        <p className="text-base font-semibold tracking-[-0.03em] text-white">Interspace</p>
        <p className="text-xs font-medium text-slate-400">Realtors CRM</p>
      </div>
    </Link>
  );
}

function NavigationList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-1.5" aria-label="Primary navigation">
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all",
              isActive
                ? "bg-white text-[#0F172A] shadow-[0_12px_28px_rgba(255,255,255,0.12)]"
                : "text-slate-300 hover:bg-white/[0.07] hover:text-white",
            )}
          >
            <Icon
              className={cn(
                "h-[18px] w-[18px] shrink-0",
                isActive ? "text-[#2563EB]" : "text-slate-400 group-hover:text-white",
              )}
            />
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
            {item.phase !== "active" ? (
              <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                Soon
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

function TopHeader({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0]/80 bg-[rgba(248,250,252,0.86)] px-4 py-3 backdrop-blur-2xl sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1720px] items-center gap-3">
        <Button
          aria-label="Open navigation"
          size="icon"
          variant="secondary"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="hidden min-w-0 flex-1 items-center gap-3 rounded-full border border-[#E2E8F0] bg-white px-4 py-2.5 shadow-sm md:flex">
          <Search className="h-4 w-4 shrink-0 text-[#64748B]" />
          <input
            aria-label="Global search"
            className="w-full border-0 bg-transparent text-sm text-[#0F172A] outline-none placeholder:text-[#94A3B8]"
            placeholder="Search leads, properties, owners, or deals"
          />
          <Badge tone="blue" className="hidden lg:inline-flex">
            Ctrl K
          </Badge>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Button variant="secondary" className="hidden sm:inline-flex">
            Add Lead
          </Button>
          <Button variant="navy" className="hidden sm:inline-flex">
            Share Listing
          </Button>
          <Button aria-label="Notifications" variant="secondary" size="icon">
            <Bell className="h-[18px] w-[18px]" />
          </Button>
          <div className="hidden items-center gap-3 rounded-full border border-[#E2E8F0] bg-white py-1 pl-1 pr-3 shadow-sm sm:flex">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#0F172A] text-xs font-bold text-white">
              BI
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-[#0F172A]">Billal Irfan</p>
              <p className="text-xs text-[#64748B]">Super Admin</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
