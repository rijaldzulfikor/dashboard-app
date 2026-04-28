"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Box, User, Settings } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: "/dashboard", icon: Home },
    { href: "/asset", icon: Box },
    { href: "/profile", icon: User },
    { href: "/settings", icon: Settings },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-slate-800 px-6 py-3 rounded-full flex gap-6 shadow-lg">
      {navItems.map((item, index) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link key={index} href={item.href}>
            <Icon
              className={`w-5 h-5 transition ${
                isActive
                  ? "text-yellow-400"
                  : "text-gray-400 hover:text-yellow-400"
              }`}
            />
          </Link>
        );
      })}
    </div>
  );
}
