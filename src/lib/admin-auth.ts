export const ADMIN_COOKIE = "geloof_admin_session";
export const SESSION_VALUE = "authenticated";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "geloof2025";
}
