import {initializeApp, FirebaseApp} from 'firebase/app';
import {browserLocalPersistence, getAuth, setPersistence, Auth} from 'firebase/auth';
import {doc, getDocFromServer, getFirestore, Firestore} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app: FirebaseApp = initializeApp(firebaseConfig);

export const auth: Auth = getAuth(app);

// Explicitly target the provisioned Firestore database ID (never default implicitly)
export const db: Firestore = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Persist user sign-in state cleanly across reloads
void setPersistence(auth, browserLocalPersistence).catch(() => {
  // Fallback safely if browser blocks local persistence (e.g., restricted iframe/private mode)
});

/**
 * Firebase App Check Readiness Hook (Stage One Architecture Only).
 *
 * Enforcement is intentionally disabled until a verified reCAPTCHA Enterprise
 * or reCAPTCHA v3 site key is provisioned and tested in the Firebase Console.
 * To enable later, configure `recaptchaSiteKey` in firebase-applet-config.json
 * and set `VITE_ENABLE_FIREBASE_APP_CHECK=true`.
 */
export const appCheckReadiness = {
  configured: Boolean(firebaseConfig.recaptchaSiteKey),
  enforced: false,
  note: 'Prepared for Firebase App Check activation once provider site key is configured and tested.',
};

let connectionTested = false;

export async function testFirestoreConnection(): Promise<void> {
  if (connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Unable to reach Firestore. Please verify Firebase configuration.');
    }
  }
}

void testFirestoreConnection();

export {app};
