import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type UserType = "provider" | "client";
export type SubscriptionPlan = "free" | "starter" | "premium";

export interface User {
  id: string;
  name: string;
  email: string;
  userType: UserType;
  avatar?: string;
  bio?: string;
  category?: string;
  location?: string;
  plan: SubscriptionPlan;
  weeklyApplications: number;
  weekStartDate: string;
  rating?: number;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string, userType: UserType) => Promise<boolean>;
  logout: () => Promise<void>;
  updateUser: (updates: Partial<User>) => Promise<void>;
  canApply: () => boolean;
  applyToJob: () => Promise<boolean>;
  getApplicationsRemaining: () => number;
  getMaxApplications: () => number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "@contrata_ai_user";
const CREDENTIALS_KEY = "@contrata_ai_credentials";

const getMaxApplicationsForPlan = (plan: SubscriptionPlan): number => {
  switch (plan) {
    case "free": return 2;
    case "starter": return 5;
    case "premium": return 999;
    default: return 2;
  }
};

const checkWeekReset = (user: User): User => {
  const weekStart = new Date(user.weekStartDate);
  const now = new Date();
  const daysSinceStart = Math.floor((now.getTime() - weekStart.getTime()) / (1000 * 60 * 60 * 24));
  
  if (daysSinceStart >= 7) {
    return {
      ...user,
      weeklyApplications: 0,
      weekStartDate: now.toISOString(),
    };
  }
  return user;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        let parsedUser = JSON.parse(stored) as User;
        parsedUser = checkWeekReset(parsedUser);
        setUser(parsedUser);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(parsedUser));
      }
    } catch (error) {
      console.error("Failed to load user:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const storedCreds = await AsyncStorage.getItem(CREDENTIALS_KEY);
      if (storedCreds) {
        const creds = JSON.parse(storedCreds);
        if (creds[email] && creds[email].password === password) {
          const storedUser = creds[email].user as User;
          const updatedUser = checkWeekReset(storedUser);
          setUser(updatedUser);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  };

  const signup = async (name: string, email: string, password: string, userType: UserType): Promise<boolean> => {
    try {
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        userType,
        plan: "free",
        weeklyApplications: 0,
        weekStartDate: new Date().toISOString(),
        rating: 4.5,
      };

      const storedCreds = await AsyncStorage.getItem(CREDENTIALS_KEY);
      const creds = storedCreds ? JSON.parse(storedCreds) : {};
      
      if (creds[email]) {
        return false;
      }

      creds[email] = { password, user: newUser };
      await AsyncStorage.setItem(CREDENTIALS_KEY, JSON.stringify(creds));
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      setUser(newUser);
      return true;
    } catch (error) {
      console.error("Signup error:", error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const updateUser = async (updates: Partial<User>) => {
    if (!user) return;
    
    try {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
      
      const storedCreds = await AsyncStorage.getItem(CREDENTIALS_KEY);
      if (storedCreds) {
        const creds = JSON.parse(storedCreds);
        if (creds[user.email]) {
          creds[user.email].user = updatedUser;
          await AsyncStorage.setItem(CREDENTIALS_KEY, JSON.stringify(creds));
        }
      }
    } catch (error) {
      console.error("Update user error:", error);
    }
  };

  const canApply = (): boolean => {
    if (!user || user.userType !== "provider") return false;
    const max = getMaxApplicationsForPlan(user.plan);
    return user.weeklyApplications < max;
  };

  const applyToJob = async (): Promise<boolean> => {
    if (!canApply() || !user) return false;
    
    const updatedUser = {
      ...user,
      weeklyApplications: user.weeklyApplications + 1,
    };
    
    await updateUser(updatedUser);
    return true;
  };

  const getApplicationsRemaining = (): number => {
    if (!user) return 0;
    const max = getMaxApplicationsForPlan(user.plan);
    return Math.max(0, max - user.weeklyApplications);
  };

  const getMaxApplications = (): number => {
    if (!user) return 2;
    return getMaxApplicationsForPlan(user.plan);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      signup,
      logout,
      updateUser,
      canApply,
      applyToJob,
      getApplicationsRemaining,
      getMaxApplications,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
