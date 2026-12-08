import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {ErrorBoundary} from './components/common/ErrorBoundary';
import {AuthProvider} from './contexts/AuthContext';
import {AppStateProvider} from './contexts/AppStateContext';
import {AppLayout} from './components/layout/AppLayout';
import {HomePage} from './pages/HomePage';
import {ExplorePage} from './pages/ExplorePage';
import {BenefitsPage} from './pages/BenefitsPage';
import {PrayerSpacesPage} from './pages/PrayerSpacesPage';
import {BusinessesPage} from './pages/BusinessesPage';
import {CommunityPage} from './pages/CommunityPage';
import {ContributePage} from './pages/ContributePage';
import {SavedPage} from './pages/SavedPage';
import {ProfilePage} from './pages/ProfilePage';
import {SignInPage} from './pages/SignInPage';
import {NotFoundPage} from './pages/NotFoundPage';

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <AppStateProvider>
            <AppLayout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/benefits" element={<BenefitsPage />} />
                <Route path="/prayer-spaces" element={<PrayerSpacesPage />} />
                <Route path="/businesses" element={<BusinessesPage />} />
                <Route path="/community" element={<CommunityPage />} />
                <Route path="/contribute" element={<ContributePage />} />
                <Route path="/saved" element={<SavedPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/sign-in" element={<SignInPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </AppLayout>
          </AppStateProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
