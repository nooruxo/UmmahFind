import {GoogleAuthProvider, signInWithPopup, signOut, User} from 'firebase/auth';
import {auth} from './firebase';

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

export function getFriendlyAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as {code?: unknown}).code)
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Sign-in was cancelled before completion. You can try again anytime.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in window. Please allow pop-ups for this site and try again.';
    case 'auth/network-request-failed':
      return 'We could not connect to the sign-in service. Please check your internet connection.';
    case 'auth/too-many-requests':
      return 'Too many sign-in attempts were made recently. Please wait a moment and try again.';
    case 'auth/user-disabled':
      return 'This account is currently disabled. Please contact support for assistance.';
    default:
      return 'We could not complete sign-in right now. Please try again in a moment.';
  }
}

export async function signInWithGoogle(): Promise<User> {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}
