import {useAppState} from '../contexts/AppStateContext';

export function useSavedItems() {
  const {
    savedItems,
    savedLoading,
    savedError,
    savingIds,
    isResourceSaved,
    toggleSaveResource,
    removeSavedById,
    refreshSavedItems,
    clearSavedError,
  } = useAppState();

  return {
    savedItems,
    savedLoading,
    savedError,
    savingIds,
    isResourceSaved,
    toggleSaveResource,
    removeSavedById,
    refreshSavedItems,
    clearSavedError,
  };
}
