import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from '@/src/app/providers/LanguageProvider';
import { MotionProvider } from '@/src/app/providers/MotionProvider';
import { ThemeProvider } from '@/src/app/providers/ThemeProvider';
import { AppRouter } from '@/src/app/router';

export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <MotionProvider>
            <AppRouter />
          </MotionProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
