import { useEffect, useState } from 'react';
import { CheckCircle2, PauseCircle, XCircle } from 'lucide-react';
import { applicationAPI } from '../../services/api';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { getScoreBadgeClass } from '../../utils/formatters';

const HRShortlistingPage = () => {
  const [apps, setApps] = useState([]);
  const [notes, setNotes] = useState({});
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const load = () => {
    setLoading(true);
    applicationAPI
      .list()
      .then((res) => setApps(res.data?.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const updateDecision = async (id, status) => {
    try {
      await applicationAPI.updateStatus(id, { status, hrNotes: notes[id] || '' });
      showToast(`Candidate marked as ${status}`);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update status', 'error');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="HR Shortlisting"
        subtitle="FR05: Human HR review controls shortlisting, hold, and rejection decisions."
      />

      {apps.length === 0 ? (
        <EmptyState title="No candidates to review" />
      ) : (
        <div className="space-y-4">
          {apps.map((app) => (
            <div key={app._id} className="card card-3d-hover p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-base font-bold text-[#171717]">{app.candidateName}</h3>
                    <StatusBadge status={app.status} />
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${getScoreBadgeClass(app.aiScore)}`}>
                      AI Score: {app.aiScore}%
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#747474]">
                    {app.vacancyId?.title || 'Vacancy'} â€¢ {app.candidateEmail} â€¢ Advisory: {app.aiRecommendation}
                  </p>
                  <p className="mt-2 text-sm text-[#171717]">{app.aiExplanation}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E4E4E4] pt-4">
                <input
                  className="input-field max-w-md"
                  placeholder="Add HR review notes..."
                  value={notes[app._id] ?? app.hrNotes ?? ''}
                  onChange={(e) => setNotes({ ...notes, [app._id]: e.target.value })}
                />
                <button onClick={() => updateDecision(app._id, 'Shortlisted')} className="btn-success">
                  <CheckCircle2 className="h-4 w-4" /> Shortlist
                </button>
                <button onClick={() => updateDecision(app._id, 'OnHold')} className="btn-secondary">
                  <PauseCircle className="h-4 w-4" /> Hold
                </button>
                <button
                  onClick={() => updateDecision(app._id, 'Rejected')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
                >
                  <XCircle className="h-4 w-4" /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HRShortlistingPage;
