"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Bell, CalendarDays, CreditCard, FolderOpen, Home, LayoutDashboard, LogOut, Menu, Package, Settings, User, Users, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { fetchApi, clearCachedToken } from "@/lib/api-client";
import { Button } from "@/components/ui/button";

type Role = "customer" | "manager" | "admin";

const LINKS: Record<Role, { href: string; label: string; icon: ReactNode }[]> = {
  customer: [
    { href: "/dashboard/customer", label: "Overview", icon: <LayoutDashboard className="h-5 w-5" /> },
    { href: "/dashboard/customer/packages", label: "Packages", icon: <Package className="h-5 w-5" /> },
    { href: "/dashboard/customer/bookings", label: "My Bookings", icon: <CalendarDays className="h-5 w-5" /> },
    { href: "/dashboard/customer/payments", label: "Payments", icon: <CreditCard className="h-5 w-5" /> },
    { href: "/dashboard/customer/profile", label: "Profile", icon: <User className="h-5 w-5" /> },
  ],
  manager: [
    { href: "/dashboard/manager", label: "Overview", icon: <LayoutDashboard className="h-5 w-5" /> },
    { href: "/dashboard/manager/packages", label: "Packages", icon: <Package className="h-5 w-5" /> },
    { href: "/dashboard/manager/bookings", label: "Bookings", icon: <CalendarDays className="h-5 w-5" /> },
    { href: "/dashboard/manager/events", label: "Events", icon: <FolderOpen className="h-5 w-5" /> },
    { href: "/dashboard/manager/payments", label: "Payments", icon: <CreditCard className="h-5 w-5" /> },
    { href: "/dashboard/manager/profile", label: "Profile", icon: <User className="h-5 w-5" /> },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: <LayoutDashboard className="h-5 w-5" /> },
    { href: "/dashboard/admin/managers", label: "Managers", icon: <Users className="h-5 w-5" /> },
    { href: "/dashboard/admin/customers", label: "Customers", icon: <User className="h-5 w-5" /> },
    { href: "/dashboard/admin/categories", label: "Categories", icon: <FolderOpen className="h-5 w-5" /> },
    { href: "/dashboard/admin/packages", label: "Packages", icon: <Package className="h-5 w-5" /> },
    { href: "/dashboard/admin/bookings", label: "Bookings", icon: <CalendarDays className="h-5 w-5" /> },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: <CreditCard className="h-5 w-5" /> },
  ],
};

export function DashboardShell({ children, defaultRole }: { children: ReactNode; defaultRole: Role }) {
  const [pathname, setPathname] = useState("/");
  useEffect(() => {
    const update = () => setPathname(window.location.pathname);
    update();
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [role, setRole] = useState<Role>(() => {
    if (typeof window === "undefined") return defaultRole;
    const saved = window.localStorage.getItem("cateraos_role");
    return saved === "admin" || saved === "manager" || saved === "customer" ? saved : defaultRole;
  });
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetchApi("/api/users/me");
        const data = await res.json().catch(() => null);
        const r = data?.data?.user?.role;
        if (!cancelled && (r === "customer" || r === "manager" || r === "admin")) {
          setRole(r);
          try { window.localStorage.setItem("cateraos_role", r); } catch {}
        }
      } catch { /* keep default */ }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetchApi("/api/notifications");
        const data = await res.json().catch(() => null);
        if (!cancelled && data?.success) setNotifications(data.notifications || []);
      } catch { /* bell stays empty */ }
    };
    load();
    const t = setInterval(load, 30_000);
    return () => { cancelled = true; clearInterval(t); };
  }, [pathname]);

  const unread = notifications.filter(n => !n.read).length;
  const user = session?.user as any;
  const links = LINKS[role];

  const nav = (
    <nav aria-label={`${role} dashboard`} className="flex flex-col gap-1 p-4">
      <Link href="/" className="mb-5 font-heading text-2xl font-semibold text-foreground">CateraOS</Link>
      {links.map(l => {
        const isOverview = l.href === `/dashboard/${role}`;
        const active = isOverview ? pathname === l.href : (pathname === l.href || pathname.startsWith(`${l.href}/`));
        return (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition ${active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-primary/10"}`}>
            {l.icon}<span>{l.label}</span>
          </Link>
        );
      })}
      <Link href="/dashboard/notifications" onClick={() => setOpen(false)} aria-current={pathname === "/dashboard/notifications" ? "page" : undefined}
        className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition ${pathname === "/dashboard/notifications" ? "bg-primary text-primary-foreground" : "hover:bg-primary/10"}`}>
        <Bell className="h-5 w-5" /> Notifications{unread > 0 && <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${pathname === "/dashboard/notifications" ? "bg-white/20 text-primary-foreground" : "bg-primary text-white"}`}>{unread}</span>}
      </Link>
      <Link href="/" className="mt-2 flex items-center gap-3 rounded-full px-4 py-2.5 text-sm hover:bg-primary/10"><Home className="h-5 w-5" /> Back to site</Link>
    </nav>
  );

  const markRead = async (id: string) => {
    setNotifications(ns => ns.map(n => String(n._id || n.id) === id ? { ...n, read: true } : n));
    await fetchApi(`/api/notifications/${id}/read`, { method: "POST" }).catch(() => {});
  };

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-border bg-card lg:block">{nav}</aside>
      {open && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] border-r border-border bg-card shadow-xl transition-transform lg:hidden ${open ? "translate-x-0" : "-translate-x-full"}`} aria-hidden={!open}>
        <button className="absolute right-3 top-3 rounded-full p-2 hover:bg-muted" onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></button>
        {nav}
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-card/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="rounded-full lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-5 w-5" /></Button>
            <span className="font-heading text-xl font-semibold lg:hidden">CateraOS</span>
            <span className="hidden rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold capitalize text-primary lg:inline-flex">{role} dashboard</span>
          </div>
          <div className="relative flex items-center gap-2">
            <div className="relative">
              <Button variant="outline" size="icon" className="relative rounded-full" aria-label={`Notifications, ${unread} unread`} onClick={() => { setNotesOpen(v => !v); setProfileOpen(false); }}>
                <Bell className="h-5 w-5" />
                {unread > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">{unread}</span>}
              </Button>
              {notesOpen && (
                <div className="absolute right-0 top-12 z-50 w-80 max-w-[90vw] rounded-xl border border-border bg-card p-3 shadow-xl">
                  <p className="px-2 py-1 text-sm font-semibold">Notifications</p>
                  {notifications.length === 0 ? <p className="px-2 py-3 text-sm text-muted-foreground">No notifications yet.</p> : notifications.slice(0, 6).map(n => (
                    <button key={String(n._id || n.id)} onClick={() => markRead(String(n._id || n.id))} className={`block w-full rounded-lg px-2 py-2 text-left text-sm hover:bg-muted ${n.read ? "text-muted-foreground" : "font-medium"}`}>
                      <span className="block">{n.title}</span><span className="block text-xs font-normal text-muted-foreground">{n.message}</span>
                    </button>
                  ))}
                  <Link href="/dashboard/notifications" onClick={() => setNotesOpen(false)} className="block px-2 py-2 text-sm font-medium text-primary">View all</Link>
                </div>
              )}
            </div>
            <div className="relative">
              <button className="flex items-center gap-2 rounded-full border border-border py-1 pl-1 pr-3 hover:bg-muted" onClick={() => { setProfileOpen(v => !v); setNotesOpen(false); }} aria-haspopup="menu" aria-expanded={profileOpen}>
                {user?.image ? <img src={user.image} alt="" className="h-8 w-8 rounded-full object-cover" /> : <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white"><User className="h-4 w-4" /></span>}
                <span className="hidden max-w-32 truncate text-sm font-medium sm:block">{user?.name || "Account"}</span>
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-12 z-50 w-56 rounded-xl border border-border bg-card p-2 shadow-xl" role="menu">
                  <p className="truncate px-3 py-2 text-sm"><span className="block font-semibold">{user?.name || ""}</span><span className="text-muted-foreground">{user?.email || ""}</span></p>
                  <Link href={role === "manager" ? "/dashboard/manager/profile" : role === "admin" ? "/dashboard/admin" : "/dashboard/customer/profile"} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted" onClick={() => setProfileOpen(false)}><Settings className="h-4 w-4" /> {role === "admin" ? "Dashboard" : "Profile"}</Link>
                  <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10" onClick={async () => { clearCachedToken(); try { window.localStorage.removeItem("cateraos_role"); } catch {} await authClient.signOut().catch(() => {}); window.location.href = "/login"; }}><LogOut className="h-4 w-4" /> Logout</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl min-w-0 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
