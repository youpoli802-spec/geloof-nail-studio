"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { uk } from "@/lib/i18n";

export function AdminLoginForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/admin";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push(from);
        router.refresh();
      } else {
        setError(uk.admin.wrongPassword);
      }
    } catch {
      setError(uk.admin.wrongPassword);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-lg">
      <div className="text-center mb-8">
        <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center mx-auto mb-4">
          <Lock className="text-white" size={24} />
        </div>
        <h1 className="font-display text-2xl text-charcoal">{uk.admin.loginTitle}</h1>
        <p className="text-muted-foreground text-sm mt-2">{uk.admin.loginDesc}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="admin-password">{uk.admin.password}</Label>
          <Input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5"
            placeholder="••••••••"
            required
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button variant="luxury" className="w-full" type="submit" disabled={loading}>
          {loading ? uk.common.loading : uk.admin.login}
        </Button>
      </form>
      <p className="text-xs text-muted-foreground text-center mt-6">
        За замовчуванням: geloof2025
      </p>
    </div>
  );
}
