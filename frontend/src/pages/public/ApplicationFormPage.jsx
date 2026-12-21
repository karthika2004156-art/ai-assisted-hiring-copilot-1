// Sprint 1: CV upload requires a logged-in candidate account (no upload before login)
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Upload, ShieldCheck } from 'lucide-react';
import { applicationAPI, vacancyAPI } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import ErrorAlert from '../../components/common/ErrorAlert';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ApplicationFormPage = () => {
  const { vacancyId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const { showToast } = useToast();

  const [vacancy, setVacancy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      candidateName: user?.name || '',
      candidateEmail: user?.email || '',
      phone: user?.phone || '',
      coverLetter: ''
    }
  });

  // Require login before a candidate can access the CV upload form
  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location }, replace: true });
    }
  }, [authLoading, isAuthenticated, navigate, location]);

  useEffect(() => {
    if (authLoading || !isAuthenticated) return;
    vacancyAPI
      .getById(vacancyId)
      .then((res) => setVacancy(res.data?.data))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load vacancy.'))
      .finally(() => setLoading(false));
  }, [vacancyId, authLoading, isAuthenticated]);

  if (authLoading) {
    return <LoadingSpinner label="Verifying session..." />;
  }

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 text-center">
        <div className="card p-10">
          <ShieldCheck className="mx-auto h-12 w-12 text-[#E91D27]" />
          <h2 className="mt-6 text-2xl font-bold text-[#000000]">Account required to apply</h2>
          <p className="mt-3 text-sm text-[#747474]">
            You must sign in or create a candidate account before you can upload a CV and apply for this position.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to={{ pathname: '/login', state: { from: location } }}
              className="btn-primary px-8 py-3"
            >
              Sign In
            </Link>
            <Link to="/register" className="btn-secondary px-8 py-3">
              Create Candidate Account
            </Link>
          </div>
          <p className="mt-6 text-xs text-[#747474]">
            Already have an account? Sign in. New to Surge Global? Create an account to track your applications.
          </p>
        </div>
      </div>
    );
  }

  const onSubmit = async (values) => {
    setError('');
    if (!selectedFile) {
      setError('Please upload your CV in PDF or DOCX format (max 5MB).');
      return;
    }

    const formData = new FormData();
    formData.append('vacancyId', vacancyId);
    formData.append('candidateName', values.candidateName);
    formData.append('candidateEmail', values.candidateEmail);
    formData.append('phone', values.phone || '');
    formData.append('coverLetter', values.coverLetter || '');
    formData.append('cv', selectedFile);

    setSubmitting(true);
    try {
      const res = await applicationAPI.submit(formData);
      showToast('Application submitted successfully!');
      navigate('/application-confirmation', { state: { application: res.data?.data, vacancy } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Preparing application form..." />;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link to={`/careers/${vacancyId}`} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] transition-colors hover:text-[#E91D27]">
        <ArrowLeft className="h-4 w-4" /> Back to Job Details
      </Link>

      <div className="card p-8">
        <h1 className="text-2xl font-bold text-[#000000]">Apply for {vacancy?.title || 'Position'}</h1>
        <p className="mt-1 text-sm text-[#747474]">{vacancy?.department} • {vacancy?.location}</p>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#E91D27]/20 bg-[#E91D27]/[0.04] p-4 text-xs text-[#171717]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#E91D27]" />
          <span>
            Your CV is securely stored and never exposed publicly. Personal identifiers are redacted during AI-assisted skill screening, and all hiring decisions are made by human reviewers.
          </span>
        </div>

        <div className="mt-5">
          <ErrorAlert message={error} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Full Name *</label>
              <input className="input-field" {...register('candidateName', { required: 'Full name is required' })} />
              {errors.candidateName && <p className="mt-1 text-xs text-[#E91D27]">{errors.candidateName.message}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Email Address *</label>
              <input
                type="email"
                className="input-field"
                {...register('candidateEmail', { required: 'Valid email is required' })}
              />
              {errors.candidateEmail && <p className="mt-1 text-xs text-[#E91D27]">{errors.candidateEmail.message}</p>}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Phone Number</label>
            <input className="input-field" placeholder="+94 77 123 4567" {...register('phone')} />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Upload CV (PDF or DOCX, max 5MB) *</label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#E4E4E4] bg-[#FAFAFA] px-6 py-8 text-center transition-all duration-300 hover:border-[#E91D27] hover:bg-[#E91D27]/[0.03]">
              <Upload className="h-7 w-7 text-[#E91D27]" />
              <span className="mt-2 text-sm font-semibold text-[#000000]">
                {selectedFile ? selectedFile.name : 'Click to select PDF or DOCX file'}
              </span>
              <span className="mt-1 text-xs text-[#747474]">Accepted formats: .pdf, .docx</span>
              <input
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="hidden"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              />
            </label>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Cover Note (Optional)</label>
            <textarea rows={4} className="input-field" placeholder="Briefly highlight why you are a great fit..." {...register('coverLetter')} />
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full py-3 text-base">
            {submitting ? 'Submitting & Screening CV...' : 'Submit Application'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplicationFormPage;
