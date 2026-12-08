import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {User} from 'firebase/auth';
import {auth, db} from './firebase';
import {Resource} from '../types/resource';
import {SavedItem, UserProfile} from '../types/user';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function getFriendlyFirestoreError(error: unknown): string {
  const raw = error instanceof Error ? error.message : '';
  if (raw.includes('Quota exceeded')) {
    return 'Daily database capacity has been reached. Please try again tomorrow.';
  }
  if (raw.includes('Missing or insufficient permissions') || raw.includes('permission-denied')) {
    return 'You do not have permission to access this record. Please sign in with a verified account.';
  }
  if (raw.includes('offline') || raw.includes('unavailable')) {
    return 'You appear to be offline. Saved changes require an active internet connection.';
  }
  return 'We ran into a temporary issue syncing your account data. Please try again.';
}

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;

function sanitizeText(value: string, maxLength: number, fallback: string): string {
  const trimmed = value.trim();
  if (!trimmed) return fallback.slice(0, maxLength);
  return trimmed.slice(0, maxLength);
}

function formatTimestamp(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string') {
    return value;
  }
  return new Date().toISOString();
}

export async function syncUserProfile(user: User): Promise<UserProfile> {
  const uid = user.uid;
  if (!VALID_ID_REGEX.test(uid)) {
    throw new Error('Invalid user identifier.');
  }

  const path = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  const displayName = sanitizeText(user.displayName ?? user.email?.split('@')[0] ?? 'Community Member', 120, 'Community Member');
  const email = sanitizeText(user.email ?? '', 254, 'member@example.com');
  const photoURL = user.photoURL ? user.photoURL.trim().slice(0, 512) : null;

  try {
    const existingSnap = await getDoc(userRef);

    if (!existingSnap.exists()) {
      await setDoc(userRef, {
        uid,
        displayName,
        email,
        photoURL,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const existingData = existingSnap.data();
      const changed =
        existingData.displayName !== displayName ||
        existingData.email !== email ||
        (existingData.photoURL ?? null) !== photoURL;

      if (changed) {
        await updateDoc(userRef, {
          displayName,
          email,
          photoURL,
          updatedAt: serverTimestamp(),
        });
      }
    }

    const freshSnap = await getDoc(userRef);
    const data = freshSnap.data();
    return {
      uid,
      displayName: typeof data?.displayName === 'string' ? data.displayName : displayName,
      email: typeof data?.email === 'string' ? data.email : email,
      photoURL: typeof data?.photoURL === 'string' ? data.photoURL : null,
      createdAt: formatTimestamp(data?.createdAt),
      updatedAt: formatTimestamp(data?.updatedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  if (!VALID_ID_REGEX.test(uid)) return null;
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      uid: String(data.uid ?? uid),
      displayName: String(data.displayName ?? 'Community Member'),
      email: String(data.email ?? ''),
      photoURL: typeof data.photoURL === 'string' ? data.photoURL : null,
      createdAt: formatTimestamp(data.createdAt),
      updatedAt: formatTimestamp(data.updatedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchSavedItems(uid: string): Promise<SavedItem[]> {
  if (!VALID_ID_REGEX.test(uid)) return [];
  const path = `users/${uid}/savedItems`;
  try {
    const q = query(collection(db, 'users', uid, 'savedItems'), orderBy('savedAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((itemDoc) => {
      const data = itemDoc.data();
      return {
        resourceId: String(data.resourceId ?? itemDoc.id),
        resourceType: String(data.resourceType ?? 'community_service'),
        title: String(data.title ?? ''),
        category: String(data.category ?? ''),
        city: String(data.city ?? ''),
        savedAt: formatTimestamp(data.savedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveResourceForUser(uid: string, resource: Resource): Promise<SavedItem> {
  if (!VALID_ID_REGEX.test(uid) || !VALID_ID_REGEX.test(resource.id)) {
    throw new Error('Invalid identifier for saved resource.');
  }

  const path = `users/${uid}/savedItems/${resource.id}`;
  const itemRef = doc(db, 'users', uid, 'savedItems', resource.id);

  const payload = {
    resourceId: resource.id,
    resourceType: sanitizeText(String(resource.resourceType), 40, 'community_service'),
    title: sanitizeText(resource.title, 200, 'Saved Community Resource'),
    category: sanitizeText(resource.category, 80, 'Community Services'),
    city: sanitizeText(resource.city, 80, 'Canada'),
    savedAt: serverTimestamp(),
  };

  try {
    await setDoc(itemRef, payload);
    return {
      resourceId: payload.resourceId,
      resourceType: payload.resourceType,
      title: payload.title,
      category: payload.category,
      city: payload.city,
      savedAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeSavedResourceForUser(uid: string, resourceId: string): Promise<void> {
  if (!VALID_ID_REGEX.test(uid) || !VALID_ID_REGEX.test(resourceId)) {
    throw new Error('Invalid identifier for removing saved resource.');
  }

  const path = `users/${uid}/savedItems/${resourceId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'savedItems', resourceId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
