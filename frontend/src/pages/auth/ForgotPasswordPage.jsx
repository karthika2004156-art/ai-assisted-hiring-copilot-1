import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI } from '../../services/api';
import { useToast } from '../../hooks/useToast';
import ErrorAlert from '../../components/common/ErrorAlert';

const ForgotPasswordPage = () => {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [devToken, setDevToken] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authAPI.forgotPassword({ email });
      showToast('Reset instructions issued.');
      if (res.data?.data?.devResetToken) {
        setDevToken(res.data.data.devResetToken);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to request password reset.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="card p-8">
        <h1 className="text-2xl font-bold text-[#000000]">Forgot Password</h1>
        <p className="mt-1 text-sm text-[#747474]">Enter your registered email to receive a password reset token.</p>

        <div className="mt-4">
          <ErrorAlert message={error} />
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#171717]">Email Address</label>
            <input type="email" required className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Sending...' : 'Request Reset Token'}
          </button>
        </form>

        {devToken && (
          <div className="mt-5 rounded-xl border border-[#E91D27]/25 bg-[#FAFAFA] p-4 text-xs text-[#171717]">
            <p className="font-bold text-[#E91D27]">Development Mock Email Token:</p>
            <p className="mt-1 break-all font-mono text-[#171717]">{devToken}</p>
            <Link to={`/reset-password?token=${devToken}`} className="mt-2 inline-block font-semibold text-[#E91D27] underline hover:text-[#000000]">
              Proceed to Reset Password →
            </Link>
          </div>
        )}

        <p className="mt-6 text-center text-sm text-[#747474]">
          <Link to="/login" className="font-semibold text-[#E91D27] transition hover:text-[#000000]">
            Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
