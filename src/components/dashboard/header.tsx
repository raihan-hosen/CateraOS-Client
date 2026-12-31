import { ReactNode } from "react";
import { LogOut } from "lucide-react";
import { usePathname, useSearch } from "next/navigation";

interface HeaderProps {
  role: string;
  onLogout: () => void;
}

export const Header = ({ role, onLogout }: HeaderProps) => {
  const pathname = usePathname();
  const search = useSearch();

  return (
    <header className="flex items-center justify-between border-b border-border px-6 py-3 bg-background">
      <div className="flex items-center gap-4">
        <span className="text-xl font-heading text-foreground">CateraOS</span>
      </div>

      <div className="flex items-center gap-4">
        {/* Logout button */}
        <button
          onClick={onLogout}
          className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-destructive/10 text-destructive transition-colors"
        >
          {role === "admin" && <LogOut className="mr-2 w-4 h-4" />}{" "}
          Logout
        </button>
      </div>
    </header>
  );
};