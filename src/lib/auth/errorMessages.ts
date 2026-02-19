import { FirebaseError } from "firebase/app";

/**
 * Maps Firebase authentication error codes to user-friendly messages
 */
const errorMessages: Record<string, string> = {
  // Email/Password Sign In Errors
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/user-disabled": "This account has been disabled. Please contact support.",
  "auth/user-not-found": "No account found with this email address.",
  "auth/wrong-password": "Incorrect password. Please try again.",
  "auth/invalid-credential": "Invalid email or password. Please try again.",
  
  // Sign Up Errors
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/weak-password": "Password must be at least 8 characters long.",
  "auth/operation-not-allowed": "This sign-in method is not enabled. Please contact support.",
  
  // Rate Limiting
  "auth/too-many-requests": "Too many failed attempts. Please try again later or reset your password.",
  
  // Google Sign In Errors
  "auth/popup-closed-by-user": "Sign-in was cancelled. Please try again.",
  "auth/popup-blocked": "Sign-in popup was blocked. We will try a different method.",
  "auth/account-exists-with-different-credential": "An account already exists with this email using a different sign-in method.",
  
  // Password Reset Errors
  "auth/missing-email": "Please enter your email address.",
  
  // Network Errors
  "auth/network-request-failed": "Network error. Please check your connection and try again.",
  
  // Session Errors
  "auth/requires-recent-login": "Please sign in again to perform this action.",
  "auth/credential-already-in-use": "This credential is already associated with another account.",
  
  // Generic Errors
  "auth/internal-error": "An internal error occurred. Please try again.",
};

/**
 * Default error message for unknown errors
 */
const DEFAULT_ERROR_MESSAGE = "An unexpected error occurred. Please try again.";

/**
 * Transforms a Firebase error into a user-friendly message
 * @param error - The error object from Firebase
 * @returns A user-friendly error message
 */
export function getAuthErrorMessage(error: unknown): string {
  console.error("getAuthErrorMessage received error:", {
    error,
    type: typeof error,
    isFirebaseError: error instanceof Error,
    code: (error as any)?.code || "N/A",
    message: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error ? error.stack : "N/A"
  });

  if (error instanceof FirebaseError) {
    const message = errorMessages[error.code] || DEFAULT_ERROR_MESSAGE;
    console.log(`Firebase error (${error.code}):`, message);
    return message;
  }
  
  if (error instanceof Error) {
    console.log("Generic error:", error.message);
    return error.message || DEFAULT_ERROR_MESSAGE;
  }
  
  console.log("Unknown error type:", typeof error);
  return DEFAULT_ERROR_MESSAGE;
}

/**
 * Validates email format
 * @param email - The email to validate
 * @returns An error message if invalid, or null if valid
 */
export function validateEmail(email: string): string | null {
  if (!email.trim()) {
    return "Email is required.";
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Please enter a valid email address.";
  }
  
  return null;
}

/**
 * Validates password strength
 * @param password - The password to validate
 * @returns An error message if invalid, or null if valid
 */
export function validatePassword(password: string): string | null {
  if (!password) {
    return "Password is required.";
  }
  
  if (password.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  
  if (!/[A-Z]/.test(password)) {
    return "Password must include at least one uppercase letter.";
  }
  
  if (!/[a-z]/.test(password)) {
    return "Password must include at least one lowercase letter.";
  }
  
  if (!/[0-9]/.test(password)) {
    return "Password must include at least one number.";
  }
  
  if (!/[^A-Za-z0-9]/.test(password)) {
    return "Password must include at least one special character.";
  }
  
  return null;
}

/**
 * Validates password confirmation
 * @param password - The original password
 * @param confirmPassword - The confirmation password
 * @returns An error message if invalid, or null if valid
 */
export function validatePasswordConfirmation(
  password: string,
  confirmPassword: string
): string | null {
  if (!confirmPassword) {
    return "Please confirm your password.";
  }
  
  if (password !== confirmPassword) {
    return "Passwords do not match.";
  }
  
  return null;
}

/**
 * Form field validation result
 */
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

/**
 * Validates login form data
 */
export function validateLoginForm(email: string, password: string): ValidationResult {
  const errors: Record<string, string> = {};
  
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  
  const passwordError = validatePassword(password);
  if (passwordError) errors.password = passwordError;
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validates registration form data
 */
export function validateRegisterForm(
  email: string,
  password: string,
  confirmPassword: string
): ValidationResult {
  const errors: Record<string, string> = {};
  
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  
  const passwordError = validatePassword(password);
  if (passwordError) errors.password = passwordError;
  
  const confirmError = validatePasswordConfirmation(password, confirmPassword);
  if (confirmError) errors.confirmPassword = confirmError;
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
