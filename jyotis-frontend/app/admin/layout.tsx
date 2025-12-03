"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const token = Cookies.get("token");
    if (!token && pathname !== "/admin/login") {
      router.push("/admin/login");
    }
  }, [pathname, router]);

  if (!isMounted) {
    return null;
  }

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = () => {
    Cookies.remove("token");
    router.push("/admin/login");
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6">
        <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>
        <nav className="space-y-4">
          <Link
            href="/admin/dashboard"
            className={`block py-2 px-4 rounded ${
              pathname === "/admin/dashboard" ? "bg-gray-700" : "hover:bg-gray-800"
            }`}
          >
            Dashboard
          </Link>
          <Link
            href="/admin/services"
            className={`block py-2 px-4 rounded ${
              pathname.startsWith("/admin/services")
                ? "bg-gray-700"
                : "hover:bg-gray-800"
            }`}
          >
            Services
          </Link>
        </nav>
        <div className="mt-8 pt-8 border-t border-gray-700">
          <Button
            variant="destructive"
            className="w-full"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
