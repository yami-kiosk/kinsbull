import { BrowserRouter } from 'react-router-dom';
import GlowOrbs from './components/GlowOrbs';
import ScrollToTop from './components/ScrollToTop';
import MusicPlayer from './components/MusicPlayer';
import AnimatedRoutes from './components/AnimatedRoutes';
import { MusicProvider } from './context/MusicContext';
import { SettingsProvider } from './context/SettingsContext';

export default function App() {
  return (
    <BrowserRouter>
      <SettingsProvider>
        <MusicProvider>
          <GlowOrbs />
          <ScrollToTop />
          <MusicPlayer />
          <AnimatedRoutes />
        </MusicProvider>
      </SettingsProvider>
    </BrowserRouter>
  );
}
