"use client";

import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { User, Package, Settings, LogOut, LogIn } from 'lucide-react';

const UserMenu = () => {
  const { user, logOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await logOut();
      setIsOpen(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Not logged in - show login/register buttons
  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/login"
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <LogIn className="w-5 h-5" />
          <span className="hidden lg:inline">Sign in</span>
        </Link>
        <Link
          href="/register"
          className="px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          <span className="hidden lg:inline">Sign up</span>
        </Link>
      </div>
    );
  }

  // Logged in - show user dropdown
  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 transition-colors"
        aria-label="User menu"
        aria-expanded={isOpen}
      >
        <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center text-white">
          {user.photoURL ? (
            <img src={user.photoURL} alt={user.displayName || "User"} className="w-full h-full rounded-full" />
          ) : (
            <User className="w-5 h-5" />
          )}
        </div>
        <span className="hidden lg:inline text-gray-700">
          {user.displayName || user.email?.split("@")[0]}
        </span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="font-medium text-gray-900 truncate">{user.displayName}</p>
            <p className="text-sm text-gray-500 truncate">{user.email}</p>
          </div>
          
          <nav className="py-1">
            <MenuLink href="/account" icon={User} label="Account" onClick={() => setIsOpen(false)} />
            <MenuLink href="/orders" icon={Package} label="Orders" onClick={() => setIsOpen(false)} />
            <MenuLink href="/settings" icon={Settings} label="Settings" onClick={() => setIsOpen(false)} />
          </nav>
          
          <div className="border-t border-gray-100">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Menu link component
const MenuLink = ({ 
  href, 
  icon: Icon, 
  label, 
  onClick 
}: { 
  href: string; 
  icon: React.ComponentType<{ className?: string }>; 
  label: string;
  onClick: () => void;
}) => (
  <Link
    href={href}
    onClick={onClick}
    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
  >
    <Icon className="w-4 h-4" />
    <span>{label}</span>
  </Link>
);

export default UserMenu;
