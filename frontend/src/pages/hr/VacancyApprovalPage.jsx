// PB01: Vacancy creation feature
// PB15: Extract structured candidate profile information from uploaded CVs
// PB16: Anonymise configured personal identifiers in screening view
// PB17: Analyse candidate skills explicitly stated in parsed CV
// PB18: Compare candidate education and experience with vacancy requirements
import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Globe } from 'lucide-react';
import { vacancyAPI } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const VacancyApprovalPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [vacancies, setVacancies] = useState([]);
  const [comments, setComments] = useState({});
  const [loading, setLoading] = useState(true);

  const canApprove = ['Management', 'HiringManager', 'Admin'].includes(user?.role);

  const load = () => {
    setLoading(true);
    vacancyAPI
      .list()
      .then((res) => setVacancies(res.data?.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await vacancyAPI.updateStatus(id, { status, approvalComments: comments[id] || '' });
      showToast(`Vacancy updated to ${status}`);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Action failed', 'error');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Vacancy Approval & Publishing"
        subtitle="FR02: Management and Hiring Managers approve or reject requisitions; HR publishes approved roles."
      />

      {vacancies.length === 0 ? (
        <EmptyState title="No vacancies in queue" />
      ) : (
        <div className="space-y-4">
          {vacancies.map((v) => (
            <div key={v._id} className="card card-3d-hover p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-[#171717]">{v.title}</h3>
                    <StatusBadge status={v.status} />
                  </div>
                  <p className="mt-1 text-xs text-[#747474]">
                    {v.department} â€¢ {v.location} â€¢ {v.experienceYears}+ yrs â€¢ Skills: {(v.requiredSkills || []).join(', ')}
                  </p>
                  <p className="mt-2 text-sm text-[#747474]">{v.responsibilities}</p>
                  {v.approvalComments && (
                    <p className="mt-2 text-xs font-medium text-[#747474]">Review Note: {v.approvalComments}</p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E4E4E4] pt-4">
                <input
                  className="input-field max-w-md"
                  placeholder="Optional approval / review comment..."
                  value={comments[v._id] || ''}
                  onChange={(e) => setComments({ ...comments, [v._id]: e.target.value })}
                />
                {canApprove && v.status === 'Pending' && (
                  <>
                    <button onClick={() => updateStatus(v._id, 'Approved')} className="btn-success">
                      <CheckCircle2 className="h-4 w-4" /> Approve
                    </button>
                    <button
                      onClick={() => updateStatus(v._id, 'Rejected')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
                    >
                      <XCircle className="h-4 w-4" /> Reject
                    </button>
                  </>
                )}
                {v.status === 'Approved' && (
                  <button onClick={() => updateStatus(v._id, 'Published')} className="btn-primary">
                    <Globe className="h-4 w-4" /> Publish to Careers
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VacancyApprovalPage;
