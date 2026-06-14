"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uk } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLogin = pathname === "/admin/login";

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  if (isLogin) {
    return (
      <div className="min-h-screen bg-beige flex items-center justify-center p-4">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige">
      <header className="sticky top-0 z-50 glass border-b border-gold/10">
        <div className="container-luxury flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="text-gold" size={22} />
            <div>
              <p className="font-display text-lg text-charcoal">{uk.admin.title}</p>
              <p className="text-xs text-muted-foreground">Geloof Nail Studio</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">На сайт</Link>
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut size={14} className="mr-1" />
              {uk.admin.logout}
            </Button>
          </div>
        </div>
      </header>
      <main className={cn("container-luxury px-4 py-8")}>{children}</main>
    </div>
  );
}
