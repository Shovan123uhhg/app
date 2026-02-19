"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth, db } from "@/lib/firebase/config";
import { collection, doc, setDoc, getDoc } from "firebase/firestore";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await persistUserProfile(currentUser);
      }
      setLoading(false);
      setError(null);
    });

    return unsubscribe;
  }, []);

  // Handle redirect result for Google Sign-In fallback
  useEffect(() => {
    const handleRedirectResult = async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result?.user) {
          await persistUserProfile(result.user);
        }
      } catch (err: any) {
        console.error("Redirect sign-in error:", err);
        setError(err.message || "Failed to complete sign-in");
      }
    };

    handleRedirectResult();
  }, []);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError(err.message || "Failed to sign in");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Persist user profile to Firestore
  const persistUserProfile = async (user: User) => {
    try {
      const userRef = doc(collection(db, "users"), user.uid);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      } else {
        await setDoc(userRef, {
          displayName: user.displayName,
          photoURL: user.photoURL,
          updatedAt: new Date(),
        }, { merge: true });
      }
    } catch (err: any) {
      console.error("Failed to persist user profile:", err);
    }
  };

  const signUp = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await persistUserProfile(userCredential.user);
    } catch (err: any) {
      setError(err.message || "Failed to sign up");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logOut = async () => {
    setLoading(true);
    setError(null);
    try {
      await signOut(auth);
    } catch (err: any) {
      setError(err.message || "Failed to log out");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    setLoading(true);
    setError(null);
    const provider = new GoogleAuthProvider();
    
    try {
      console.log("Starting Google sign-in with popup");
      // Try popup first for better UX
      const userCredential = await signInWithPopup(auth, provider);
      console.log("Google sign-in successful:", userCredential.user.uid);
      await persistUserProfile(userCredential.user);
      console.log("User profile persisted");
    } catch (err: any) {
      console.error("Google sign-in error details:", {
        code: err.code,
        message: err.message,
        name: err.name,
        stack: err.stack,
        fullError: err
      });
      
      // If popup is blocked or any other error, use redirect directly
      try {
        console.log("Using redirect method for Google sign-in");
        await signInWithRedirect(auth, provider);
        // Redirect will happen, so we don't need to do anything else
        // The redirect result will be handled by the useEffect above
      } catch (redirectErr: any) {
        console.error("Redirect sign-in error details:", {
          code: redirectErr.code,
          message: redirectErr.message,
          name: redirectErr.name,
          stack: redirectErr.stack,
          fullError: redirectErr
        });
        setError(redirectErr.message || "Failed to sign in with Google");
        setLoading(false);
        throw redirectErr;
      }
    }
  };

  const resetPassword = async (email: string) => {
    setLoading(true);
    setError(null);
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (err: any) {
      setError(err.message || "Failed to send password reset email");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    logOut,
    signInWithGoogle,
    resetPassword,
    error,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
