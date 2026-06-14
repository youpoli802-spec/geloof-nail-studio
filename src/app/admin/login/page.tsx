"use client";

import { Suspense } from "react";
import { AdminLoginForm } from "./login-form";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="text-center text-muted-foreground">Завантаження...</div>}>
      <AdminLoginForm />
    </Suspense>
  );
}
