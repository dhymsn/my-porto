import { getAdminSession } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Login page menggunakan layout yang sama, jadi hanya guard jika bukan /admin/login
  // Pada App Router, /admin/login juga mewarisi layout ini; cek session di page /admin/page.tsx
  // atau pisahkan lewat route group jika ingin bypass total.
  const session = await getAdminSession();
  void session;

  
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">{children}</div>
  );
}