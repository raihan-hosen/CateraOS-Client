import { ReactNode } from "react";
import { usePathname, useSearch } from "next/navigation";

interface SidebarLink {
  href: string;
  label: string;
  icon: ReactNode;
  description?: string;
}

const customerLinks: SidebarLink[] = [
  { href: "/", icon: <Home />, label: "Home", description: "Dashboard" },
  { href: "/packages", icon: <Folder />, label: "Packages", description: "Browse packages" },
  { href: "/about", icon: <UsersRound />, label: "About", description: "Our story" },
  { href: "/contact", icon: <Mail />, label: "Contact", description: "Get in touch" },
];

const managerLinks: SidebarLink[] = [
  { href: "/", icon: <Home />, label: "Home", description: "Dashboard" },
  { href: "/packages", icon: <Folder />, label: "Packages", description: "Manage packages" },
  { href: "/bookings", icon: <Calendar />, label: "Bookings", description: "Manage bookings" },
  { href: "/notifications", icon: <Bell />, label: "Notifications", description: "View notifications" },
];

const adminLinks: SidebarLink[] = [
  { href: "/", icon: <Home />, label: "Home", description: "Dashboard" },
  { href: "/users", icon: <Users />, label: "Users", description: "User management" },
  { href: "/bookings", icon: <Calendar />, label: "Bookings", description: "Manage all bookings" },
  { href: "/packages", icon: <Folder />, label: "Packages", description: "Manage packages" },
  { href: "/notifications", icon: <Bell />, label: "Notifications", description: "View notifications" },
  { href: "/settings", icon: <Settings />, label: "Settings", description: "System settings" },
];

export const Sidebar = ({
  role = "customer",
}: { role: string }) => {
  const pathname = usePathname();
  const search = useSearch();

  const links = {
    customer: customerLinks,
    manager: managerLinks,
    admin: adminLinks,
  }[role] || customerLinks;

  return (
    <div
      className={`fixed left-0 top-0 bottom-0 w-64 border-r border-border flex flex-col pt-6 transition-transform duration-300 ${role === "customer" && "md:hidden"} w-64`}
    >
      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.href} className="group">
            <a
              href={link.href}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-primary/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20`}
              onClick={search.navigate(link.href)}
            >
              {link.icon}
              <span className="hidden md:block">{link.label}</span>
            </a>
            {link.description && (
              <p className="text-xs text-muted-foreground mt-0.5">{link.description}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};