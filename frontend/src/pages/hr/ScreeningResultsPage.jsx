import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { applicationAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getScoreBadgeClass } from '../../utils/formatters';

const ScreeningResultsPage = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationAPI
      .list()
      .then((res) => setApps(res.data?.data || []))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'candidateName', header: 'Candidate', render: (r) => <span className="font-semibold text-[#171717]">{r.candidateName}</span> },
    { key: 'vacancy', header: 'Role', render: (r) => r.vacancyId?.title || 'â€”' },
    {
      key: 'aiScore',
      header: 'Match Score',
      render: (r) => <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${getScoreBadgeClass(r.aiScore)}`}>{r.aiScore}%</span>
    },
    {
      key: 'matched',
      header: 'Matched Skills',
      render: (r) => (r.matchedRequiredSkills || []).join(', ') || 'â€”'
    },
    {
      key: 'missing',
      header: 'Missing Skills',
      render: (r) => (r.missingRequiredSkills || []).join(', ') || 'None'
    },
    { key: 'recommendation', header: 'AI Advisory', render: (r) => <span className="text-xs text-[#747474]">{r.aiRecommendation}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'view',
      header: 'Profile',
      render: (r) => (
        <Link to={`/hr/candidates/${r._id}`} className="text-xs font-semibold text-[#E91D27] hover:underline">
          View Details â†’
        </Link>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Screening Results" subtitle="Explainable AI skill breakdown and advisory recommendations across all applications." />
      {loading ? <LoadingSpinner /> : <DataTable columns={columns} data={apps} emptyTitle="No screening results available" />}
    </div>
  );
};

export default ScreeningResultsPage;
