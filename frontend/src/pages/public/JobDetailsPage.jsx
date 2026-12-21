import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, Clock, MapPin, DollarSign, CheckCircle2 } from 'lucide-react';
import { vacancyAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

const JobDetailsPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    vacancyAPI
      .getById(id)
      .then((res) => setJob(res.data?.data))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load job details.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner label="Loading vacancy details..." />;
  if (error || !job) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <ErrorAlert message={error || 'Vacancy not found.'} />
        <Link to="/careers" className="btn-secondary mt-4">
          <ArrowLeft className="h-4 w-4" /> Back to Careers
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link to="/careers" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] transition-colors hover:text-[#E91D27]">
        <ArrowLeft className="h-4 w-4" /> Back to Open Roles
      </Link>

      <div className="card p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4E4] pb-6 sm:flex-row sm:items-center">
          <div>
            <span className="rounded-full border border-[#E91D27]/25 bg-[#E91D27]/[0.07] px-3 py-1 text-xs font-semibold text-[#E91D27]">
              {job.department}
            </span>
            <h1 className="mt-3 text-3xl font-bold text-[#000000]">{job.title}</h1>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-[#747474]">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-[#E91D27]" /> {job.location}</span>
              <span className="flex items-center gap-1"><Briefcase className="h-4 w-4 text-[#E91D27]" /> {job.employmentType}</span>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-[#E91D27]" /> {job.experienceYears}+ Years</span>
              <span className="flex items-center gap-1"><DollarSign className="h-4 w-4 text-[#E91D27]" /> {job.salaryRange}</span>
            </div>
          </div>
          <Link to={`/apply/${job._id}`} className="btn-primary shrink-0 px-6 py-3">
            Apply for this Role
          </Link>
        </div>

        <div className="mt-6 space-y-6">
          {job.description && (
            <div>
              <h2 className="text-lg font-bold text-[#000000]">Role Overview</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#747474]">{job.description}</p>
            </div>
          )}

          <div>
            <h2 className="text-lg font-bold text-[#000000]">Responsibilities</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#747474]">{job.responsibilities}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#000000]">Required Skills</h3>
              <ul className="mt-3 space-y-2">
                {(job.requiredSkills || []).map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-sm text-[#171717]">
                    <CheckCircle2 className="h-4 w-4 text-[#E91D27]" /> {skill}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#000000]">Preferred Skills</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {(job.preferredSkills || []).length > 0 ? (
                  job.preferredSkills.map((skill) => (
                    <span key={skill} className="rounded-md border border-[#E4E4E4] bg-white px-3 py-1 text-xs font-semibold text-[#171717]">
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-[#747474]">None specified</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;
