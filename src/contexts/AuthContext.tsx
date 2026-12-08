import React, {createContext, useCallback, useEffect, useState} from 'react';
import {onAuthStateChanged, User} from 'firebase/auth';
import {auth} from '../lib/firebase';
import {getFriendlyAuthError, signInWithGoogle, signOutUser} from '../lib/auth';
import {fetchUserProfile, getFriendlyFirestoreError, syncUserProfile} from '../lib/firestore';
import {UserProfile} from '../types/user';

export interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signIn: () => Promise<boolean>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setProfile(null);
        setAuthReady(true);
        return;
      }

      try {
        const synced = await syncUserProfile(firebaseUser);
        setProfile(synced);
      } catch (error) {
        setAuthError(getFriendlyFirestoreError(error));
        // Fall back to safe Auth display metadata without assuming Firestore persistence succeeded
        setProfile({
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName ?? 'Community Member',
          email: firebaseUser.email ?? '',
          photoURL: firebaseUser.photoURL ?? null,
          createdAt: firebaseUser.metadata.creationTime ?? new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const signIn = useCallback(async (): Promise<boolean> => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithGoogle();
      return true;
    } catch (error) {
      setAuthError(getFriendlyAuthError(error));
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const signOut = useCallback(async (): Promise<void> => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signOutUser();
      setProfile(null);
    } catch (error) {
      setAuthError(getFriendlyAuthError(error));
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const refreshProfile = useCallback(async (): Promise<void> => {
    if (!auth.currentUser) return;
    try {
      const fetched = await fetchUserProfile(auth.currentUser.uid);
      if (fetched) {
        setProfile(fetched);
      }
    } catch (error) {
      setAuthError(getFriendlyFirestoreError(error));
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        authLoading,
        authError,
        clearAuthError,
        signIn,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
