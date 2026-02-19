"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/contexts/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Profile</h1>
          <div className="mt-8">
            {user?.photoURL && (
              <img
                src={user.photoURL}
                alt={user.displayName || "User"}
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
            )}
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {user?.displayName || "User"}
            </h2>
            <p className="text-gray-600 mb-4">{user?.email}</p>
            <p className="text-lg text-gray-600">
              Manage your profile information here.
            </p>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}
