// Sprint 1: Candidate dashboard — applications only (interviews/notifications are Sprint 2)
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, FileText, ArrowRight } from 'lucide-react';
import { applicationAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import { formatDate } from '../../utils/formatters';

const CandidateDashboardPage = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    applicationAPI
      .listMine()
      .then((res) => setApps(res.data?.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load your applications.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading your career dashboard..." />;

  const shortlisted = apps.filter((a) => a.status === 'Shortlisted').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Candidate Dashboard"
        subtitle="Track your job applications and screening progress."
        actions={
          <Link to="/careers" className="btn-primary">
            Browse Open Roles <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <ErrorAlert message={error} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <KpiCardValue title="My Applications" value={apps.length} icon={FileText} accent="orange" />
        <KpiCardValue title="Shortlisted" value={shortlisted} icon={Briefcase} accent="amber" />
      </div>

      <div className="card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-[#000000]">Recent Applications</h2>
          <Link to="/candidate/applications" className="text-xs font-semibold text-[#E91D27] transition hover:text-[#000000]">
            View All
          </Link>
        </div>
        {apps.length === 0 ? (
          <p className="text-sm text-[#747474]">You have not submitted any applications yet.</p>
        ) : (
          <div className="space-y-3">
            {apps.slice(0, 5).map((a) => (
              <div key={a._id} className="flex items-center justify-between rounded-xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-3 transition hover:border-[#E91D27]/35">
                <div>
                  <p className="text-sm font-semibold text-[#000000]">{a.vacancyId?.title || 'Role'}</p>
                  <p className="text-xs text-[#747474]">Applied {formatDate(a.createdAt)}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const KpiCardValue = ({ title, value, icon: Icon }) => (
  <div className="card p-5">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs font-semibold text-[#747474] uppercase tracking-wider">{title}</p>
        <p className="mt-1 text-2xl font-bold text-[#000000]">{value}</p>
      </div>
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F4F4] text-[#E91D27]">
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </div>
);

export default CandidateDashboardPage;
