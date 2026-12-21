// Sprint 1: HR dashboard — vacancy & screening hub (reports/analytics are Sprint 2)
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Sparkles, ListChecks, ArrowRight } from 'lucide-react';
import { vacancyAPI, applicationAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

const HRDashboardPage = () => {
  const [vacancies, setVacancies] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([vacancyAPI.list(), applicationAPI.list()])
      .then(([vRes, aRes]) => {
        setVacancies(vRes.data?.data || []);
        setApplications(aRes.data?.data || []);
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load HR dashboard.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading HR Recruitment Copilot..." />;

  const published = vacancies.filter((v) => v.status === 'Published').length;
  const shortlisted = applications.filter((a) => a.status === 'Shortlisted').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="HR & Recruiter Dashboard"
        subtitle="Manage vacancies, review AI-screened candidates, and shortlist manually."
        actions={
          <>
            <Link to="/hr/vacancies/new" className="btn-primary">
              <Briefcase className="h-4 w-4" /> Create Vacancy
            </Link>
            <Link to="/hr/screening" className="btn-secondary">
              <Sparkles className="h-4 w-4" /> AI Screening
            </Link>
          </>
        }
      />

      <ErrorAlert message={error} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Published Vacancies" value={published} icon={Briefcase} accent="navy" />
        <StatCard title="Total Applications" value={applications.length} icon={Users} accent="blue" />
        <StatCard title="Shortlisted" value={shortlisted} icon={ListChecks} accent="green" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <QuickCard
          title="Create a Vacancy"
          desc="Open a new position and let the AI extract must-have and nice-to-have skills."
          to="/hr/vacancies/new"
          icon={Briefcase}
        />
        <QuickCard
          title="AI CV Screening"
          desc="View ranked, explained candidate matches and anonymised screening."
          to="/hr/screening"
          icon={Sparkles}
        />
        <QuickCard
          title="HR Shortlisting"
          desc="Manually shortlist or reject candidates through the hiring pipeline."
          to="/hr/shortlisting"
          icon={ListChecks}
        />
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon }) => (
  <div className="card p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs font-semibold text-[#747474] uppercase tracking-wider">{title}</p>
        <p className="mt-1 text-2xl font-bold text-[#000000]">{value}</p>
      </div>
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F4F4] text-[#E91D27]">
        <Icon className="h-6 w-6" />
      </div>
    </div>
  </div>
);

const QuickCard = ({ title, desc, to, icon: Icon }) => (
  <div className="card p-6 hover:border-[#E91D27]/50 transition">
    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F4F4] text-[#E91D27] mb-4">
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="text-base font-bold text-[#000000] mb-2">{title}</h3>
    <p className="text-sm text-[#747474]">{desc}</p>
    <Link
      to={to}
      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#E91D27] hover:text-[#000000]"
    >
      Go <ArrowRight className="h-4 w-4" />
    </Link>
  </div>
);

export default HRDashboardPage;
