import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { User, Mail, Phone, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import ErrorAlert from '../../components/common/ErrorAlert';

const RegisterPage = () => {
  const { register: registerUser } = useAuth();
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
      await registerUser({
        name: values.name,
        email: values.email,
        password: values.password,
        phone: values.phone
      });
      showToast('Candidate account created successfully!');
      navigate('/candidate/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="perspective-3d mx-auto max-w-lg px-4 py-12">
      <div className="card p-8 shadow-[0_24px_60px_-20px_rgba(23,23,23,0.16)] sm:p-10">
        <span className="inline-block rounded-full border border-[#E91D27]/25 bg-[#E91D27]/[0.07] px-3 py-1 text-xs font-semibold text-[#E91D27]">
          Candidate Portal
        </span>
        <h1 className="mt-3 text-2xl font-bold text-[#000000]">Create Candidate Account</h1>
        <p className="mt-1 text-sm text-[#747474]">
          Register to submit applications, receive interview alerts, and track hiring progress.
        </p>

        <div className="mt-5">
          <ErrorAlert message={error} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#171717]">Full Name *</label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 h-4 w-4 text-[#E91D27]" />
              <input className="input-field pl-10" placeholder="Jane Doe" {...register('name', { required: 'Name is required' })} />
            </div>
            {errors.name && <p className="mt-1 text-xs text-[#E91D27]">{errors.name.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-[#171717]">Email Address *</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-[#E91D27]" />
              <input type="email" className="input-field pl-10" placeholder="jane@example.com" {...register('email', { required: 'Valid email is required' })} />
            </div>
            {errors.email && <p className="mt-1 text-xs text-[#E91D27]">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-[#171717]">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-3 h-4 w-4 text-[#E91D27]" />
              <input className="input-field pl-10" placeholder="+94 77 000 0000" {...register('phone')} />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-[#171717]">Password (min 6 chars) *</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-[#E91D27]" />
              <input
                type={showPassword ? 'text' : 'password'}
                className="input-field pl-10 pr-10"
                placeholder="••••••••"
                {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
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
            {submitting ? 'Creating Account...' : 'Create Account'} <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#747474]">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#E91D27] transition hover:text-[#000000]">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
