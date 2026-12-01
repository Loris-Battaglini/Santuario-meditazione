import { useEffect } from 'react';
import { GlobalStyle } from './style/GlobalStyle';
import { Navbar } from './components/navbar';
import { Contact } from './pages/Contact';
import { Practice } from './pages/Practice';
import { Home } from './pages/Home';
import styled from 'styled-components';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { AudioSettingsProvider, useAudioSettings } from './context/AudioSettingsContext';

const PageContainer = styled.div`
  width: 100%;
  max-width: 96rem;
  min-width: 0;
  margin: 0 auto;
  padding: 0 clamp(1rem, 2vw, 2rem);
`;

const PersistentHome = styled.div<{ $isHome: boolean }>`
  display: ${({ $isHome }) => ($isHome ? 'contents' : 'none')};
`;

function AppContent() {
  const { pathname } = useLocation();
  const { masterVolume, isMuted } = useAudioSettings();

  useEffect(() => {
    const settings = { masterVolume, isMuted };
    window.__masterAudioSettings = settings;
    window.dispatchEvent(
      new CustomEvent('master-audio-change', { detail: settings }),
    );
  }, [masterVolume, isMuted]);

  return (
    <>
      <Navbar />
      <PageContainer>
        <PersistentHome $isHome={pathname === '/'}>
          <Home />
        </PersistentHome>
        <Routes>
          <Route path="/contact" element={<Contact />} />
          <Route path="/practice" element={<Practice />} />
        </Routes>
      </PageContainer>
    </>
  );
}

function App() {
  return (
    <AudioSettingsProvider>
      <GlobalStyle />
      <Router basename={import.meta.env.BASE_URL}>
        <AppContent />
      </Router>
    </AudioSettingsProvider>
  );
}
export default App;