import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import AppRoutes from './routes/AppRoutes';
import Ambient3DBackground from './components/common/Ambient3DBackground';
import CursorGlow from './components/common/CursorGlow';

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <div className="relative min-h-screen bg-white text-[#171717]">
            <Ambient3DBackground />
            <CursorGlow />
            <div className="relative z-20">
              <AppRoutes />
            </div>
          </div>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
