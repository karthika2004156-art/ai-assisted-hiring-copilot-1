import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { ROLE_DASHBOARD_MAP } from '../../utils/constants';
import ErrorAlert from '../../components/common/ErrorAlert';
import surgeHeroWaveImg from '../../assets/images/surge-hero-wave.jpg';

const LoginPage = () => {
  const { login, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = async (values) => {
    setError('');
    setSubmitting(true);
    try {
      const loggedUser = await login(values);
      showToast(`Welcome back, ${loggedUser.name}`);

      const targetRoute = ROLE_DASHBOARD_MAP[loggedUser.role];
      if (!targetRoute) {
        setError('Your account role is not authorized to access this portal.');
        await logout();
        return;
      }

      navigate(targetRoute);
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Invalid email or password');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="perspective-3d mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="card grid overflow-hidden shadow-[0_24px_60px_-20px_rgba(23,23,23,0.18)] lg:grid-cols-5">
        <div className="group relative flex flex-col justify-between overflow-hidden border-b border-white/10 bg-[#171717] p-8 text-white lg:col-span-2 lg:border-b-0 lg:border-r">
          <img
            src={surgeHeroWaveImg}
            alt=""
            aria-hidden="true"
            className="surge-img-zoom pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#680D11]/85 via-[#171717]/85 to-[#090404]/95" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 animate-float-slow rounded-full bg-[#E91D27]/30 blur-3xl" />

          <div className="relative z-10">
            <span className="surge-pill-dark">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E91D27]" /> Unified Access Portal
            </span>
            <h2 className="mt-4 text-2xl font-bold leading-tight text-white">
              Surge Global <span className="text-gradient-hero">Hiring Copilot</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#E4E4E4]">
              Sign in with your Candidate or internal Surge Global staff credentials. Your workspace automatically adapts to your assigned role.
            </p>
          </div>

          <div className="relative z-10 mt-8 space-y-2 rounded-xl border border-white/15 bg-[#171717]/75 p-4 text-xs text-[#E4E4E4] backdrop-blur-md">
            <p className="font-semibold text-white">Need an internal staff account?</p>
            <p className="text-[#C6C6C6]">
              Internal staff accounts (HR, Admin) are provisioned securely by your System Administrator.
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-10 lg:col-span-3">
          <h1 className="text-2xl font-bold text-[#000000]">Sign In</h1>
          <p className="mt-1 text-sm text-[#747474]">Enter your email and password to continue.</p>

          <div className="mt-5">
            <ErrorAlert message={error} />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-[#E91D27]" />
                <input
                  type="email"
                  autoComplete="email"
                  className="input-field pl-10"
                  placeholder="you@company.com"
                  {...register('email', { required: 'Email is required' })}
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-[#E91D27]">{errors.email.message}</p>}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-sm font-semibold text-[#171717]">Password</label>
                <Link to="/forgot-password" className="text-xs font-semibold text-[#E91D27] transition hover:text-[#000000]">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-[#E91D27]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="input-field pl-10 pr-10"
                  placeholder="••••••••"
                  {...register('password', { required: 'Password is required' })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-[#747474] transition hover:text-[#171717]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-[#E91D27]">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
              {submitting ? 'Signing In...' : 'Sign In'} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#747474]">
            Applying for a job?{' '}
            <Link to="/register" className="font-semibold text-[#E91D27] transition hover:text-[#000000]">
              Create Candidate Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
