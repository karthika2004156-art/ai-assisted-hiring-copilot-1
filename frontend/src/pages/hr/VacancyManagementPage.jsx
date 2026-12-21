// PB01: Vacancy creation feature
// PB02: Vacancy responsibilities support
// PB03: Required and preferred skills support
// PB04: Qualifications and experience requirements
// PB05: Update existing vacancy feature
// PB14: Associate candidate application with selected vacancy
// PB15: Extract structured candidate profile information from uploaded CVs
// PB16: Anonymise configured personal identifiers in screening view
// PB17: Analyse candidate skills explicitly stated in parsed CV
// PB18: Compare candidate education and experience with vacancy requirements
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Edit2, XCircle, Globe } from 'lucide-react';
import { vacancyAPI } from '../../services/api';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import { formatDate } from '../../utils/formatters';

const VacancyManagementPage = () => {
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const { showToast } = useToast();

  const load = () => {
    setLoading(true);
    vacancyAPI
      .list()
      .then((res) => setVacancies(res.data?.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load vacancies.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handlePublish = async (id) => {
    try {
      await vacancyAPI.updateStatus(id, { status: 'Published' });
      showToast('Vacancy published to public Careers page');
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Unable to publish vacancy', 'error');
    }
  };

  const handleClose = async (id) => {
    try {
      await vacancyAPI.close(id);
      showToast('Vacancy closed');
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Unable to close vacancy', 'error');
    }
  };

  const filtered = vacancies.filter(
    (v) =>
      !search ||
      v.title.toLowerCase().includes(search.toLowerCase()) ||
      v.department.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: 'title', header: 'Role Title', render: (r) => <span className="font-semibold text-[#171717]">{r.title}</span> },
    { key: 'department', header: 'Department' },
    { key: 'experienceYears', header: 'Min Exp', render: (r) => `${r.experienceYears || 0} yrs` },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'createdAt', header: 'Created', render: (r) => formatDate(r.createdAt) },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex flex-wrap items-center gap-2">
          <Link to={`/hr/vacancies/${r._id}/edit`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#E91D27] hover:underline">
            <Edit2 className="h-3.5 w-3.5" /> Edit
          </Link>
          {r.status === 'Approved' && (
            <button onClick={() => handlePublish(r._id)} className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669] hover:underline">
              <Globe className="h-3.5 w-3.5" /> Publish
            </button>
          )}
          {r.status !== 'Closed' && (
            <button onClick={() => handleClose(r._id)} className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline">
              <XCircle className="h-3.5 w-3.5" /> Close
            </button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Vacancy Management"
        subtitle="Create, edit, publish approved vacancies, and manage open requisitions."
        actions={
          <Link to="/hr/vacancies/new" className="btn-primary">
            <PlusCircle className="h-4 w-4" /> New Vacancy
          </Link>
        }
      />
      <ErrorAlert message={error} />

      <div className="card p-4">
        <input
          className="input-field max-w-md"
          placeholder="Search vacancies by title or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? <LoadingSpinner /> : <DataTable columns={columns} data={filtered} emptyTitle="No vacancies found" />}
    </div>
  );
};

export default VacancyManagementPage;
