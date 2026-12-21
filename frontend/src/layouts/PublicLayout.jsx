import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import SurgeLogo from '../components/common/SurgeLogo';
import { useAuth } from '../hooks/useAuth';
import { ROLE_DASHBOARD_MAP } from '../utils/constants';

const PublicLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Careers', to: '/careers' },
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Contact', to: '/contact' }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-[#E4E4E4] bg-white/95 backdrop-blur-xl surge-nav-shadow">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/">
            <SurgeLogo />
          </Link>

          <nav className="hidden items-center gap-1 rounded-xl border border-[#F2F2F2] bg-[#FAFAFA] p-1 md:flex">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-1.5 text-sm font-medium transition-all duration-300 ease-out ${
                    isActive
                      ? 'bg-[#E91D27] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(233,29,39,0.45)]'
                      : 'text-[#171717] hover:bg-white hover:text-[#E91D27]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            {isAuthenticated ? (
              <>
                <Link to={ROLE_DASHBOARD_MAP[user?.role] || '/candidate/dashboard'} className="btn-primary">
                  Dashboard <ArrowRight className="h-4 w-4" />
                </Link>
                <button onClick={logout} className="btn-secondary">
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary">
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary">
                  Candidate Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg border border-[#E4E4E4] bg-white p-2 text-[#171717] transition hover:border-[#E91D27] hover:text-[#E91D27] md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#E4E4E4] bg-white/98 px-4 py-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#E91D27] font-semibold text-white'
                        : 'text-[#171717] hover:bg-[#F4F4F4] hover:text-[#E91D27]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-[#E4E4E4] pt-3">
                {isAuthenticated ? (
                  <Link
                    to={ROLE_DASHBOARD_MAP[user?.role] || '/candidate/dashboard'}
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary w-full"
                  >
                    Go to Dashboard
                  </Link>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-secondary w-full">
                      Sign In
                    </Link>
                    <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary w-full">
                      Candidate Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <main key={location.pathname} className="flex-1 animate-page-enter">
        <Outlet />
      </main>

      <footer className="relative overflow-hidden border-t border-[#E4E4E4] bg-white text-[#747474]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#E91D27] to-transparent opacity-80" />
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <SurgeLogo />
            <p className="mt-3 text-xs leading-relaxed text-[#747474]">
              Enterprise AI-Assisted Hiring Copilot empowering ethical, transparent, human-controlled talent acquisition.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#000000]">Company</h4>
            <ul className="mt-3 space-y-2 text-xs text-[#A2A2A2]">
              <li><Link to="/about" className="transition-colors duration-300 hover:text-[#171717]">About Surge Global</Link></li>
              <li><Link to="/careers" className="transition-colors duration-300 hover:text-[#171717]">Open Careers</Link></li>
              <li><Link to="/contact" className="transition-colors duration-300 hover:text-[#171717]">Contact Talent Team</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#000000]">Trust & Governance</h4>
            <ul className="mt-3 space-y-2 text-xs text-[#A2A2A2]">
              <li><Link to="/privacy" className="transition-colors duration-300 hover:text-[#171717]">Privacy & AI Ethics Policy</Link></li>
              <li><Link to="/login" className="transition-colors duration-300 hover:text-[#171717]">Employee Portal</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#E4E4E4] py-4 text-center text-xs text-[#A2A2A2]">
          © {new Date().getFullYear()} Surge Global. Human-in-the-loop AI Hiring Platform.
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
