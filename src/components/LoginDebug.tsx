"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const LoginDebug: React.FC = () => {
  const { signIn, signUp, signInWithGoogle, logOut, user, loading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [action, setAction] = useState<string | null>(null);

  const handleTest = async (testType: string) => {
    setAction(testType);
    try {
      if (testType === "signIn") {
        await signIn(email, password);
        console.log("✅ Sign in successful");
      } else if (testType === "signUp") {
        await signUp(email, password);
        console.log("✅ Sign up successful");
      } else if (testType === "google") {
        await signInWithGoogle();
        console.log("✅ Google sign in successful");
      } else if (testType === "logOut") {
        await logOut();
        console.log("✅ Log out successful");
      }
    } catch (err: any) {
      console.error(`❌ ${testType} failed:`, err);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow max-w-md mx-auto mt-8">
      <h2 className="text-xl font-bold mb-4">Authentication Debug Tool</h2>
      
      <div className="mb-4 p-3 bg-gray-50 rounded">
        <p className="text-sm">
          <strong>Current User:</strong> {user ? user.email : "Not logged in"}
        </p>
        <p className="text-sm">
          <strong>Loading:</strong> {loading ? "Yes" : "No"}
        </p>
        {error && (
          <p className="text-sm text-red-600 mt-1">
            <strong>Error:</strong> {error}
          </p>
        )}
      </div>

      <div className="mb-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded mb-2"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleTest("signIn")}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
        >
          {loading && action === "signIn" ? "..." : "Test Sign In"}
        </button>
        <button
          onClick={() => handleTest("signUp")}
          disabled={loading}
          className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
        >
          {loading && action === "signUp" ? "..." : "Test Sign Up"}
        </button>
        <button
          onClick={() => handleTest("google")}
          disabled={loading}
          className="px-4 py-2 bg-red-600 text-white rounded disabled:opacity-50"
        >
          {loading && action === "google" ? "..." : "Test Google"}
        </button>
        {user && (
          <button
            onClick={() => handleTest("logOut")}
            disabled={loading}
            className="px-4 py-2 bg-gray-600 text-white rounded disabled:opacity-50"
          >
            {loading && action === "logOut" ? "..." : "Test Log Out"}
          </button>
        )}
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded text-sm">
        <p>Open browser console to see detailed logs</p>
      </div>
    </div>
  );
};

export default LoginDebug;
