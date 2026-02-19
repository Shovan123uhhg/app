"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, AlertCircle, Check, ChevronDown, ChevronUp } from "lucide-react";
import {
  validateRegisterForm,
  getAuthErrorMessage,
} from "@/lib/auth/errorMessages";

const RegisterForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showAllRequirements, setShowAllRequirements] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const { signUp, signInWithGoogle, user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get redirect URL from query params
  const redirectTo = searchParams.get("redirect") || "/";

  // Redirect if already logged in
  useEffect(() => {
    if (user && !success) {
      router.push(redirectTo);
    }
  }, [user, router, redirectTo, success]);

  // Password strength indicator and requirements
  const getPasswordStrength = (pwd: string): { 
    strength: number; 
    label: string; 
    color: string; 
    requirements: { met: boolean; text: string }[] 
  } => {
    const requirements = [
      { met: pwd.length >= 8, text: "At least 8 characters" },
      { met: /[A-Z]/.test(pwd), text: "At least one uppercase letter" },
      { met: /[a-z]/.test(pwd), text: "At least one lowercase letter" },
      { met: /[0-9]/.test(pwd), text: "At least one number" },
      { met: /[^A-Za-z0-9]/.test(pwd), text: "At least one special character" }
    ];

    const strength = requirements.filter(req => req.met).length;

    let label: string;
    let color: string;

    if (strength <= 2) {
      label = "Weak";
      color = "bg-red-500";
    } else if (strength <= 3) {
      label = "Fair";
      color = "bg-yellow-500";
    } else if (strength <= 4) {
      label = "Good";
      color = "bg-blue-500";
    } else {
      label = "Strong";
      color = "bg-green-500";
    }

    return { strength, label, color, requirements };
  };

  const passwordStrength = getPasswordStrength(password);

  const validateForm = (): boolean => {
    const result = validateRegisterForm(email, password, confirmPassword);
    setFormErrors(result.errors);
    return result.isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await signUp(email, password);
      setSuccess(true);
      // Small delay to show success state before redirect
      setTimeout(() => {
        router.push(redirectTo);
      }, 500);
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      console.log("RegisterForm: Initiating Google sign-in");
      await signInWithGoogle();
      setSuccess(true);
      setTimeout(() => {
        router.push(redirectTo);
      }, 500);
    } catch (error) {
      console.error("RegisterForm: Google sign-in error caught", {
        error,
        type: typeof error,
        isFirebaseError: error instanceof Error,
        message: error instanceof Error ? error.message : String(error)
      });
      const errorMessage = getAuthErrorMessage(error);
      console.log("RegisterForm: Displaying error message", errorMessage);
      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-2xl sm:text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Sign in
            </Link>
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
          {/* Success Message */}
          {success && (
            <div
              className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md flex items-center"
              role="alert"
              aria-live="polite"
            >
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              <span>Account created! Redirecting...</span>
            </div>
          )}

          {/* Error Message */}
          {submitError && (
            <div
              className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md flex items-start"
              role="alert"
              aria-live="assertive"
            >
              <AlertCircle className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="rounded-md shadow-sm space-y-4">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-describedby={formErrors.email ? "email-error" : undefined}
                className={`appearance-none relative block w-full px-3 py-2 border ${
                  formErrors.email
                    ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                    : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none sm:text-sm`}
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (formErrors.email) {
                    setFormErrors((prev) => {
                      const { email: _, ...rest } = prev;
                      return rest;
                    });
                  }
                }}
                disabled={isSubmitting}
              />
              {formErrors.email && (
                <p
                  id="email-error"
                  className="mt-1 text-sm text-red-600 flex items-center"
                >
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {formErrors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  aria-describedby={
                    formErrors.password ? "password-error" : "password-requirements"
                  }
                  className={`appearance-none relative block w-full px-3 py-2 pr-10 border ${
                    formErrors.password
                      ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                      : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none sm:text-sm`}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (formErrors.password) {
                      setFormErrors((prev) => {
                        const { password: _, ...rest } = prev;
                        return rest;
                      });
                    }
                  }}
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              
              {/* Password Strength Indicator */}
              {password && (
                <div className="mt-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">Password strength</span>
                    <span className="text-xs text-gray-500">{passwordStrength.label}</span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${passwordStrength.color} transition-all duration-300`}
                      style={{ width: `${(passwordStrength.strength / 5) * 100}%` }}
                    />
                  </div>
                  
                  {/* Password Requirements List - Collapsible on mobile */}
                  <div className="mt-2">
                    {/* Show unmet requirements first, then option to expand */}
                    {(() => {
                      const unmetReqs = passwordStrength.requirements.filter(r => !r.met);
                      const metReqs = passwordStrength.requirements.filter(r => r.met);
                      const displayReqs = showAllRequirements 
                        ? passwordStrength.requirements 
                        : unmetReqs.length > 0 
                          ? unmetReqs 
                          : metReqs.slice(0, 2);
                      
                      return (
                        <>
                          <div className="space-y-1">
                            {displayReqs.map((req, index) => (
                              <div key={index} className="flex items-center text-xs">
                                {req.met ? (
                                  <Check className="w-3 h-3 mr-1 text-green-500" />
                                ) : (
                                  <AlertCircle className="w-3 h-3 mr-1 text-gray-300" />
                                )}
                                <span className={req.met ? "text-green-600" : "text-gray-500"}>
                                  {req.text}
                                </span>
                              </div>
                            ))}
                          </div>
                          
                          {/* Show expand/collapse button if there are more requirements */}
                          {passwordStrength.requirements.length > displayReqs.length && (
                            <button
                              type="button"
                              onClick={() => setShowAllRequirements(true)}
                              className="mt-1 text-xs text-blue-600 hover:text-blue-500 flex items-center"
                            >
                              Show all requirements
                              <ChevronDown className="w-3 h-3 ml-0.5" />
                            </button>
                          )}
                          
                          {/* Show collapse button when expanded */}
                          {showAllRequirements && passwordStrength.requirements.length === displayReqs.length && (
                            <button
                              type="button"
                              onClick={() => setShowAllRequirements(false)}
                              className="mt-1 text-xs text-blue-600 hover:text-blue-500 flex items-center sm:hidden"
                            >
                              Show less
                              <ChevronUp className="w-3 h-3 ml-0.5" />
                            </button>
                          )}
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}
              
              {formErrors.password && (
                <p
                  id="password-error"
                  className="mt-1 text-sm text-red-600 flex items-center"
                >
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {formErrors.password}
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Confirm password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  aria-describedby={
                    formErrors.confirmPassword ? "confirm-password-error" : undefined
                  }
                  className={`appearance-none relative block w-full px-3 py-2 pr-10 border ${
                    formErrors.confirmPassword
                      ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                      : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none sm:text-sm`}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (formErrors.confirmPassword) {
                      setFormErrors((prev) => {
                        const { confirmPassword: _, ...rest } = prev;
                        return rest;
                      });
                    }
                  }}
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              
              {/* Password Match Indicator */}
              {confirmPassword && (
                <div className="mt-1 flex items-center text-xs">
                  {password === confirmPassword ? (
                    <span className="text-green-600 flex items-center">
                      <Check className="w-3 h-3 mr-1" />
                      Passwords match
                    </span>
                  ) : (
                    <span className="text-red-600 flex items-center">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      Passwords do not match
                    </span>
                  )}
                </div>
              )}
              
              {formErrors.confirmPassword && (
                <p
                  id="confirm-password-error"
                  className="mt-1 text-sm text-red-600 flex items-center"
                >
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {formErrors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Creating account...
                </>
              ) : (
                "Create account"
              )}
            </button>
          </div>
        </form>

        {/* Divider */}
        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-50 text-gray-500">
                Or continue with
              </span>
            </div>
          </div>

          {/* Google Sign In */}
          <div className="mt-6">
            <button
              onClick={handleGoogleSignIn}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <svg
                className="h-5 w-5 mr-2"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Sign up with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
