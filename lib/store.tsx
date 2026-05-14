import React, { createContext, useContext, useReducer, useCallback, type ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ─── Types ───────────────────────────────────────────────────────────────────

export type UserRole = "worker" | "employer";

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  phone?: string;
  photoUrl?: string;
  dateOfBirth?: string;
  city?: string;
  memberSince: string;
  verificationTier: 1 | 2 | 3;
  availableNow: boolean;
}

export interface Skill {
  id: string;
  name: string;
  level: "beginner" | "intermediate" | "expert";
  category: string;
}

export interface Shift {
  id: string;
  role: string;
  employerName: string;
  employerLogo?: string;
  employerRating: number;
  payRate: number;
  estimatedTotal: number;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  location: string;
  address: string;
  distance?: number;
  description: string;
  dressCode?: string;
  requiredSkills: string[];
  status: "open" | "applied" | "accepted" | "in_progress" | "completed" | "cancelled";
  isUrgent?: boolean;
  isInstantAccept?: boolean;
  hasBonus?: boolean;
  bonusAmount?: number;
  workersNeeded: number;
  workersFilled: number;
}

export interface Application {
  id: string;
  shiftId: string;
  workerId: string;
  status: "submitted" | "under_review" | "accepted" | "declined";
  coverNote?: string;
  submittedAt: string;
}

export interface Conversation {
  id: string;
  participantName: string;
  participantPhoto?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isShiftRelated: boolean;
  shiftId?: string;
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  deepLink?: string;
}

export interface Earnings {
  today: number;
  thisWeek: number;
  thisMonth: number;
  pending: number;
  totalShifts: number;
  avgRating: number;
  onTimePercent: number;
  repeatHirePercent: number;
}

export interface EmployerProfile {
  id: string;
  businessName: string;
  industry: string;
  logoUrl?: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  locations: { name: string; address: string }[];
}

// ─── State ───────────────────────────────────────────────────────────────────

export interface AppState {
  isOnboarded: boolean;
  isAuthenticated: boolean;
  userRole: UserRole | null;
  userProfile: UserProfile | null;
  employerProfile: EmployerProfile | null;
  skills: Skill[];
  availability: boolean[][];
  shifts: Shift[];
  myShifts: Shift[];
  applications: Application[];
  conversations: Conversation[];
  notifications: Notification[];
  earnings: Earnings;
  onboardingStep: number;
}

const initialEarnings: Earnings = {
  today: 0,
  thisWeek: 0,
  thisMonth: 0,
  pending: 0,
  totalShifts: 0,
  avgRating: 0,
  onTimePercent: 0,
  repeatHirePercent: 0,
};

const initialState: AppState = {
  isOnboarded: false,
  isAuthenticated: false,
  userRole: null,
  userProfile: null,
  employerProfile: null,
  skills: [],
  availability: Array(7).fill(null).map(() => Array(4).fill(false)),
  shifts: [],
  myShifts: [],
  applications: [],
  conversations: [],
  notifications: [],
  earnings: initialEarnings,
  onboardingStep: 0,
};

// ─── Actions ─────────────────────────────────────────────────────────────────

type Action =
  | { type: "SET_ROLE"; payload: UserRole }
  | { type: "SET_ONBOARDED"; payload: boolean }
  | { type: "SET_AUTHENTICATED"; payload: boolean }
  | { type: "SET_USER_PROFILE"; payload: Partial<UserProfile> }
  | { type: "SET_EMPLOYER_PROFILE"; payload: Partial<EmployerProfile> }
  | { type: "SET_SKILLS"; payload: Skill[] }
  | { type: "SET_AVAILABILITY"; payload: boolean[][] }
  | { type: "TOGGLE_AVAILABLE_NOW" }
  | { type: "SET_SHIFTS"; payload: Shift[] }
  | { type: "SET_MY_SHIFTS"; payload: Shift[] }
  | { type: "ADD_APPLICATION"; payload: Application }
  | { type: "SET_CONVERSATIONS"; payload: Conversation[] }
  | { type: "SET_NOTIFICATIONS"; payload: Notification[] }
  | { type: "MARK_NOTIFICATION_READ"; payload: string }
  | { type: "SET_EARNINGS"; payload: Partial<Earnings> }
  | { type: "SET_ONBOARDING_STEP"; payload: number }
  | { type: "LOGOUT" }
  | { type: "LOAD_STATE"; payload: Partial<AppState> };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, userRole: action.payload };
    case "SET_ONBOARDED":
      return { ...state, isOnboarded: action.payload };
    case "SET_AUTHENTICATED":
      return { ...state, isAuthenticated: action.payload };
    case "SET_USER_PROFILE":
      return {
        ...state,
        userProfile: state.userProfile
          ? { ...state.userProfile, ...action.payload }
          : (action.payload as UserProfile),
      };
    case "SET_EMPLOYER_PROFILE":
      return {
        ...state,
        employerProfile: state.employerProfile
          ? { ...state.employerProfile, ...action.payload }
          : (action.payload as EmployerProfile),
      };
    case "SET_SKILLS":
      return { ...state, skills: action.payload };
    case "SET_AVAILABILITY":
      return { ...state, availability: action.payload };
    case "TOGGLE_AVAILABLE_NOW":
      return {
        ...state,
        userProfile: state.userProfile
          ? { ...state.userProfile, availableNow: !state.userProfile.availableNow }
          : state.userProfile,
      };
    case "SET_SHIFTS":
      return { ...state, shifts: action.payload };
    case "SET_MY_SHIFTS":
      return { ...state, myShifts: action.payload };
    case "ADD_APPLICATION":
      return { ...state, applications: [...state.applications, action.payload] };
    case "SET_CONVERSATIONS":
      return { ...state, conversations: action.payload };
    case "SET_NOTIFICATIONS":
      return { ...state, notifications: action.payload };
    case "MARK_NOTIFICATION_READ":
      return {
        ...state,
        notifications: state.notifications.map((n) =>
          n.id === action.payload ? { ...n, read: true } : n
        ),
      };
    case "SET_EARNINGS":
      return { ...state, earnings: { ...state.earnings, ...action.payload } };
    case "SET_ONBOARDING_STEP":
      return { ...state, onboardingStep: action.payload };
    case "LOGOUT":
      return { ...initialState };
    case "LOAD_STATE":
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  persistState: () => Promise<void>;
  loadPersistedState: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = "@shiftconnect_state";

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const persistState = useCallback(async () => {
    try {
      const toSave = {
        isOnboarded: state.isOnboarded,
        isAuthenticated: state.isAuthenticated,
        userRole: state.userRole,
        userProfile: state.userProfile,
        employerProfile: state.employerProfile,
        skills: state.skills,
        availability: state.availability,
        onboardingStep: state.onboardingStep,
      };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (e) {
      console.warn("Failed to persist state:", e);
    }
  }, [state]);

  const loadPersistedState = useCallback(async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch({ type: "LOAD_STATE", payload: parsed });
      }
    } catch (e) {
      console.warn("Failed to load persisted state:", e);
    }
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch, persistState, loadPersistedState }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
