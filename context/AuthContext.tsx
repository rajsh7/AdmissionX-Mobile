import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth as useClerkAuth, useUser as useClerkUser, useSignIn, useSignUp, useOAuth } from '@clerk/clerk-expo';
import * as WebBrowser from 'expo-web-browser';

WebBrowser.maybeCompleteAuthSession();

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; pending_otp: boolean; error?: string }>;
  register: (name: string, email: string, phone: string, password: string) => Promise<{ success: boolean; error?: string }>;
  verifyOtp: (email: string, otp: string, purpose?: 'login' | 'signup') => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  checkSession: () => Promise<void>;
  loginWithGoogle: (name: string, email: string) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoaded: authLoaded, isSignedIn, signOut } = useClerkAuth();
  const { isLoaded: userLoaded, user: clerkUser } = useClerkUser();
  const { signIn, isLoaded: signInLoaded, setActive: setSignInActive } = useSignIn();
  const { signUp, isLoaded: signUpLoaded, setActive: setSignUpActive } = useSignUp();
  const { startOAuthFlow: startGoogleOAuthFlow } = useOAuth({ strategy: 'oauth_google' });

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Sync user state from Clerk hooks
  useEffect(() => {
    if (authLoaded && userLoaded) {
      if (isSignedIn && clerkUser) {
        setUser({
          id: clerkUser.id,
          name: clerkUser.fullName || clerkUser.firstName || 'Student',
          email: clerkUser.primaryEmailAddress?.emailAddress || '',
          phone: clerkUser.primaryPhoneNumber?.phoneNumber || ''
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    }
  }, [authLoaded, userLoaded, isSignedIn, clerkUser]);

  const checkSession = async () => {
    // Session is managed automatically by Clerk, no-op
  };

  const login = async (email: string, password: string) => {
    if (!signInLoaded) {
      return { success: false, pending_otp: false, error: 'Sign in not ready' };
    }

    try {
      const res = await signIn.create({
        identifier: email,
        password: password
      });

      if (res.status === 'complete') {
        await setSignInActive({ session: res.createdSessionId });
        return { success: true, pending_otp: false };
      } else if (res.status === 'needs_first_factor') {
        // Trigger email OTP verification if configured in Clerk instance settings
        const emailFactor = res.supportedFirstFactors?.find(
          (f) => f.strategy === 'email_code'
        ) as any;
        if (emailFactor) {
          await signIn.prepareFirstFactor({ 
            strategy: 'email_code', 
            emailAddressId: emailFactor.emailAddressId 
          });
          return { success: true, pending_otp: true };
        }
      }
      return { success: false, pending_otp: false, error: `Login status: ${res.status}` };
    } catch (err: any) {
      return {
        success: false,
        pending_otp: false,
        error: err.errors?.[0]?.longMessage || err.message || 'An error occurred during login'
      };
    }
  };

  const register = async (name: string, email: string, phone: string, password: string) => {
    if (!signUpLoaded) {
      return { success: false, error: 'Sign up not ready' };
    }

    try {
      const formattedPhone = phone.startsWith('+') ? phone : `+91${phone}`;
      await signUp.create({
        emailAddress: email,
        password: password,
        firstName: name,
        phoneNumber: formattedPhone
      });
      
      // Automatically prepare email OTP verification code
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      return { success: true };
    } catch (err: any) {
      return {
        success: false,
        error: err.errors?.[0]?.longMessage || err.message || 'An error occurred during signup'
      };
    }
  };

  const verifyOtp = async (email: string, otp: string, purpose: 'login' | 'signup' = 'login') => {
    try {
      if (purpose === 'signup') {
        if (!signUpLoaded) return { success: false, error: 'Sign up not ready' };
        const res = await signUp.attemptEmailAddressVerification({ code: otp });
        if (res.status === 'complete') {
          await setSignUpActive({ session: res.createdSessionId });
          return { success: true };
        }
        return { success: false, error: `Verification status: ${res.status}` };
      } else {
        if (!signInLoaded) return { success: false, error: 'Sign in not ready' };
        const res = await signIn.attemptFirstFactor({ strategy: 'email_code', code: otp });
        if (res.status === 'complete') {
          await setSignInActive({ session: res.createdSessionId });
          return { success: true };
        }
        return { success: false, error: `Verification status: ${res.status}` };
      }
    } catch (err: any) {
      return {
        success: false,
        error: err.errors?.[0]?.longMessage || err.message || 'Verification failed'
      };
    }
  };

  const loginWithGoogle = async (name: string, email: string) => {
    try {
      const { createdSessionId, setActive } = await startGoogleOAuthFlow();
      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        return { success: true };
      }
      return { success: false, error: 'OAuth flow initiated but session not created' };
    } catch (err: any) {
      console.error('Clerk Google OAuth error:', err);
      return {
        success: false,
        error: err.errors?.[0]?.longMessage || err.message || 'Google login failed'
      };
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, verifyOtp, logout: handleLogout, checkSession, loginWithGoogle }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
