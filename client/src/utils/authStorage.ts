/**
 * Authentication Storage Utility for Street Team FC
 * Manages user accounts and active sessions using browser localStorage and sessionStorage.
 */

export interface UserAccount {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface UserSession {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar?: string;
  loginAt: string;
  rememberMe: boolean;
  provider?: 'local' | 'Google' | 'Apple';
}

const USERS_STORAGE_KEY = 'streetteam_users';
const SESSION_STORAGE_KEY = 'streetteam_current_user';
export const AUTH_CHANGE_EVENT = 'streetteam_auth_change';

// Initial pre-seeded demo users if none exist in localStorage
const INITIAL_DEMO_USERS: UserAccount[] = [
  {
    id: 'usr_demo_captain',
    firstName: 'Marcus',
    lastName: 'Street',
    username: 'captain10',
    email: 'captain@streetteam.fc',
    password: 'Password123',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'usr_demo_striker',
    firstName: 'Mateo',
    lastName: 'Silva',
    username: 'striker9',
    email: 'mateo@streetteam.fc',
    password: 'Password123',
    createdAt: new Date().toISOString(),
  },
];

/**
 * Retrieve all registered users from localStorage
 */
export function getStoredUsers(): UserAccount[] {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) {
      // Seed default accounts so the user can test login immediately
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(INITIAL_DEMO_USERS));
      return INITIAL_DEMO_USERS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to read users from localStorage:', err);
    return INITIAL_DEMO_USERS;
  }
}

/**
 * Register a new user account into localStorage
 */
export function registerUser(data: {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
}): { success: boolean; message: string; user?: UserAccount } {
  try {
    const users = getStoredUsers();
    const cleanEmail = data.email.trim().toLowerCase();
    const cleanUsername = data.username.trim().toLowerCase();

    // Check if email already registered
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return {
        success: false,
        message: 'An account with this email address already exists.',
      };
    }

    // Check if username already taken
    if (users.some((u) => u.username.toLowerCase() === cleanUsername)) {
      return {
        success: false,
        message: 'This username is already taken. Please choose another.',
      };
    }

    const newUser: UserAccount = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: cleanEmail,
      username: data.username.trim(),
      password: data.password,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

    return {
      success: true,
      message: 'Account created successfully!',
      user: newUser,
    };
  } catch (err) {
    console.error('Failed to save new user to localStorage:', err);
    return {
      success: false,
      message: 'Unable to save user due to a browser storage error.',
    };
  }
}

/**
 * Log in a user by verifying credentials against stored localStorage accounts
 */
export function loginUser(
  identifier: string,
  password: string,
  rememberMe: boolean = true
): { success: boolean; message: string; session?: UserSession } {
  try {
    const users = getStoredUsers();
    const cleanId = identifier.trim().toLowerCase();

    // Find by email or username
    const match = users.find(
      (u) =>
        u.email.toLowerCase() === cleanId || u.username.toLowerCase() === cleanId
    );

    if (!match) {
      return {
        success: false,
        message: 'No account found with this email or username.',
      };
    }

    if (match.password !== password) {
      return {
        success: false,
        message: 'Incorrect password. Please try again.',
      };
    }

    const session: UserSession = {
      id: match.id,
      name: `${match.firstName} ${match.lastName}`.trim() || match.username,
      username: match.username,
      email: match.email,
      loginAt: new Date().toISOString(),
      rememberMe,
      provider: 'local',
    };

    saveCurrentSession(session, rememberMe);

    return {
      success: true,
      message: `Welcome back, ${match.firstName || match.username}!`,
      session,
    };
  } catch (err) {
    console.error('Failed to process login:', err);
    return {
      success: false,
      message: 'Login failed due to a browser storage error.',
    };
  }
}

/**
 * Save active session to localStorage (if rememberMe) or sessionStorage
 */
export function saveCurrentSession(session: UserSession, rememberMe: boolean = true): void {
  try {
    const sessionData = JSON.stringify(session);
    if (rememberMe) {
      localStorage.setItem(SESSION_STORAGE_KEY, sessionData);
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } else {
      sessionStorage.setItem(SESSION_STORAGE_KEY, sessionData);
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
    // Notify application listeners of auth state change
    window.dispatchEvent(new CustomEvent(AUTH_CHANGE_EVENT, { detail: session }));
  } catch (err) {
    console.error('Failed to save session:', err);
  }
}

/**
 * Retrieve the current active session from localStorage or sessionStorage
 */
export function getCurrentSession(): UserSession | null {
  try {
    // Check localStorage first
    const localRaw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (localRaw) {
      return JSON.parse(localRaw);
    }
    // Check sessionStorage fallback
    const sessionRaw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (sessionRaw) {
      return JSON.parse(sessionRaw);
    }
    return null;
  } catch (err) {
    console.error('Failed to retrieve current session:', err);
    return null;
  }
}

/**
 * Log out user and clear storage
 */
export function logoutUser(): void {
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(AUTH_CHANGE_EVENT, { detail: null }));
  } catch (err) {
    console.error('Failed to clear session:', err);
  }
}

/**
 * Log in via social OAuth provider (Google or Apple simulation)
 */
export function loginWithSocial(provider: 'Google' | 'Apple'): UserSession {
  const session: UserSession = {
    id: `social_${provider.toLowerCase()}_${Date.now()}`,
    name: provider === 'Google' ? 'Alex Rivera' : 'Jordan Blake',
    username: provider === 'Google' ? 'alex_st' : 'jordan_fc',
    email: provider === 'Google' ? 'alex.rivera@gmail.com' : 'jordan.blake@icloud.com',
    loginAt: new Date().toISOString(),
    rememberMe: true,
    provider,
  };
  saveCurrentSession(session, true);
  return session;
}
