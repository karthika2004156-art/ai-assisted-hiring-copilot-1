import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download } from 'lucide-react';
import { applicationAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import { formatDate } from '../../utils/formatters';
import { useToast } from '../../hooks/useToast';

const MyApplicationsPage = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { showToast } = useToast();

  useEffect(() => {
    applicationAPI
      .listMine()
      .then((res) => setApps(res.data?.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load applications.'))
      .finally(() => setLoading(false));
  }, []);

  const handleDownloadCV = async (app) => {
    try {
      const res = await applicationAPI.downloadCV(app._id);
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', app.cvOriginalName || 'cv.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      showToast('Failed to download CV file', 'error');
    }
  };

  const columns = [
    { key: 'role', header: 'Position', render: (r) => <span className="font-semibold text-[#000000]">{r.vacancyId?.title || 'Role'}</span> },
    { key: 'department', header: 'Department', render: (r) => r.vacancyId?.department || '—' },
    { key: 'createdAt', header: 'Applied Date', render: (r) => formatDate(r.createdAt) },
    { key: 'status', header: 'Stage', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-3">
          <button onClick={() => handleDownloadCV(r)} className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] transition hover:text-[#E91D27]">
            <Download className="h-3.5 w-3.5" /> CV
          </button>
          <Link to="/candidate/tracking" state={{ selectedId: r._id }} className="text-xs font-semibold text-[#E91D27] hover:underline">
            Track →
          </Link>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Applications"
        subtitle="View all roles you have applied for and securely access your submitted CVs."
        actions={<Link to="/careers" className="btn-primary">Apply to Another Role</Link>}
      />
      <ErrorAlert message={error} />
      {loading ? (
        <LoadingSpinner />
      ) : (
        <DataTable
          columns={columns}
          data={apps}
          emptyTitle="No applications submitted yet"
          emptyDescription="Explore open positions on the Careers page and submit your CV."
        />
      )}
    </div>
  );
};

export default MyApplicationsPage;
