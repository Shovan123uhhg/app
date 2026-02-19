"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bottomNavItems } from "@/config/navigation";

const BottomNav = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 md:hidden z-50">
      <div className="flex justify-around items-center h-16">
        {bottomNavItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex flex-col items-center justify-center flex-1 py-2 transition-colors ${
              pathname === item.href
                ? "text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            {item.icon && <item.icon className="w-6 h-6" />}
            <span className="text-xs mt-1 font-medium">{item.name}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
