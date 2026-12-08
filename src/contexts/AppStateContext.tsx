import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {LOCATION_OPTIONS, LocationOption} from '../data/locations';
import {Resource} from '../types/resource';
import {SavedItem} from '../types/user';
import {useAuth} from '../hooks/useAuth';
import {
  fetchSavedItems,
  getFriendlyFirestoreError,
  removeSavedResourceForUser,
  saveResourceForUser,
} from '../lib/firestore';

export interface AppStateContextValue {
  selectedLocation: LocationOption;
  setSelectedLocation: (location: LocationOption) => void;
  setLocationById: (locationId: string) => void;
  activeResource: Resource | null;
  openResourceDrawer: (resource: Resource) => void;
  closeResourceDrawer: () => void;
  savedItems: SavedItem[];
  savedLoading: boolean;
  savedError: string | null;
  savingIds: Record<string, boolean>;
  isResourceSaved: (resourceId: string) => boolean;
  toggleSaveResource: (resource: Resource) => Promise<'saved' | 'removed' | 'auth_required' | 'error'>;
  removeSavedById: (resourceId: string) => Promise<boolean>;
  refreshSavedItems: () => Promise<void>;
  clearSavedError: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {user, authReady} = useAuth();
  const [selectedLocation, setSelectedLocation] = useState<LocationOption>(LOCATION_OPTIONS[0]);
  const [activeResource, setActiveResource] = useState<Resource | null>(null);

  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [savedLoading, setSavedLoading] = useState(false);
  const [savedError, setSavedError] = useState<string | null>(null);
  const [savingIds, setSavingIds] = useState<Record<string, boolean>>({});

  const loadSaved = useCallback(async (uid: string) => {
    setSavedLoading(true);
    setSavedError(null);
    try {
      const items = await fetchSavedItems(uid);
      setSavedItems(items);
    } catch (error) {
      setSavedError(getFriendlyFirestoreError(error));
    } finally {
      setSavedLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    if (!user) {
      setSavedItems([]);
      setSavedError(null);
      setSavedLoading(false);
      return;
    }
    void loadSaved(user.uid);
  }, [authReady, user, loadSaved]);

  const setLocationById = useCallback((locationId: string) => {
    const found = LOCATION_OPTIONS.find((loc) => loc.id === locationId) ?? LOCATION_OPTIONS[0];
    setSelectedLocation(found);
  }, []);

  const openResourceDrawer = useCallback((resource: Resource) => {
    setActiveResource(resource);
  }, []);

  const closeResourceDrawer = useCallback(() => {
    setActiveResource(null);
  }, []);

  const isResourceSaved = useCallback(
    (resourceId: string) => savedItems.some((item) => item.resourceId === resourceId),
    [savedItems],
  );

  const toggleSaveResource = useCallback(
    async (resource: Resource): Promise<'saved' | 'removed' | 'auth_required' | 'error'> => {
      if (!user) {
        return 'auth_required';
      }
      if (savingIds[resource.id]) {
        return isResourceSaved(resource.id) ? 'saved' : 'removed';
      }

      const alreadySaved = savedItems.some((item) => item.resourceId === resource.id);
      setSavingIds((prev) => ({...prev, [resource.id]: true}));
      setSavedError(null);

      try {
        if (alreadySaved) {
          await removeSavedResourceForUser(user.uid, resource.id);
          setSavedItems((prev) => prev.filter((item) => item.resourceId !== resource.id));
          return 'removed';
        } else {
          const saved = await saveResourceForUser(user.uid, resource);
          setSavedItems((prev) => [saved, ...prev.filter((item) => item.resourceId !== resource.id)]);
          return 'saved';
        }
      } catch (error) {
        setSavedError(getFriendlyFirestoreError(error));
        return 'error';
      } finally {
        setSavingIds((prev) => {
          const next = {...prev};
          delete next[resource.id];
          return next;
        });
      }
    },
    [user, savedItems, savingIds, isResourceSaved],
  );

  const removeSavedById = useCallback(
    async (resourceId: string): Promise<boolean> => {
      if (!user) return false;
      setSavingIds((prev) => ({...prev, [resourceId]: true}));
      setSavedError(null);
      try {
        await removeSavedResourceForUser(user.uid, resourceId);
        setSavedItems((prev) => prev.filter((item) => item.resourceId !== resourceId));
        return true;
      } catch (error) {
        setSavedError(getFriendlyFirestoreError(error));
        return false;
      } finally {
        setSavingIds((prev) => {
          const next = {...prev};
          delete next[resourceId];
          return next;
        });
      }
    },
    [user],
  );

  const refreshSavedItems = useCallback(async () => {
    if (!user) return;
    await loadSaved(user.uid);
  }, [user, loadSaved]);

  const clearSavedError = useCallback(() => setSavedError(null), []);

  return (
    <AppStateContext.Provider
      value={{
        selectedLocation,
        setSelectedLocation,
        setLocationById,
        activeResource,
        openResourceDrawer,
        closeResourceDrawer,
        savedItems,
        savedLoading,
        savedError,
        savingIds,
        isResourceSaved,
        toggleSaveResource,
        removeSavedById,
        refreshSavedItems,
        clearSavedError,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within an AppStateProvider.');
  }
  return ctx;
}
