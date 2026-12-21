// PB14: Associate candidate application with selected vacancy
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ShieldAlert } from 'lucide-react';
import { applicationAPI, vacancyAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { formatDate, getScoreBadgeClass } from '../../utils/formatters';

const ApplicationManagementPage = () => {
  const [apps, setApps] = useState([]);
  const [vacancies, setVacancies] = useState([]);
  const [vacancyFilter, setVacancyFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([applicationAPI.list(), vacancyAPI.list()])
      .then(([aRes, vRes]) => {
        setApps(aRes.data?.data || []);
        setVacancies(vRes.data?.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = apps.filter((a) => {
    if (vacancyFilter && a.vacancyId?._id !== vacancyFilter) return false;
    if (statusFilter && a.status !== statusFilter) return false;
    if (
      search &&
      !a.candidateName.toLowerCase().includes(search.toLowerCase()) &&
      !a.candidateEmail.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  const columns = [
    {
      key: 'candidate',
      header: 'Candidate',
      render: (r) => (
        <div>
          <p className="font-semibold text-[#171717]">{r.candidateName}</p>
          <p className="text-xs text-[#747474]">{r.candidateEmail}</p>
        </div>
      )
    },
    { key: 'vacancy', header: 'Vacancy', render: (r) => r.vacancyId?.title || 'â€”' },
    {
      key: 'aiScore',
      header: 'AI Score',
      render: (r) => (
        <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${getScoreBadgeClass(r.aiScore)}`}>
          {r.aiScore}%
        </span>
      )
    },
    {
      key: 'flags',
      header: 'Safety',
      render: (r) =>
        r.suspiciousFlag ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
            <ShieldAlert className="h-3.5 w-3.5" /> Flagged
          </span>
        ) : (
          <span className="text-xs text-[#747474]">Clean</span>
        )
    },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'createdAt', header: 'Applied', render: (r) => formatDate(r.createdAt) },
    {
      key: 'action',
      header: 'Review',
      render: (r) => (
        <Link to={`/hr/candidates/${r._id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#E91D27] hover:underline">
          <Eye className="h-3.5 w-3.5" /> Inspect
        </Link>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Application Management" subtitle="Browse, filter, and inspect all candidate applications across vacancies." />

      <div className="card grid gap-3 p-4 sm:grid-cols-3">
        <input
          className="input-field"
          placeholder="Search candidate name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="input-field" value={vacancyFilter} onChange={(e) => setVacancyFilter(e.target.value)}>
          <option value="">All Vacancies</option>
          {vacancies.map((v) => (
            <option key={v._id} value={v._id}>
              {v.title}
            </option>
          ))}
        </select>
        <select className="input-field" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          {['Applied', 'Screened', 'Shortlisted', 'OnHold', 'Hired', 'Rejected'].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {loading ? <LoadingSpinner /> : <DataTable columns={columns} data={filtered} emptyTitle="No applications found" />}
    </div>
  );
};

export default ApplicationManagementPage;
