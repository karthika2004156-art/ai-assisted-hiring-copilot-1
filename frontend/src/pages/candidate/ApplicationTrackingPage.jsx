// PB10 & PB11: Browse published vacancies and view vacancy details
import { useEffect, useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { applicationAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatters';

const STAGES = ['Applied', 'Screened', 'Shortlisted', 'Hired'];

const ApplicationTrackingPage = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationAPI
      .listMine()
      .then((res) => setApps(res.data?.data || []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading application progress..." />;

  return (
    <div className="space-y-6">
      <PageHeader title="Application Tracking" subtitle="Real-time milestone progress for each of your active applications." />
      {apps.length === 0 ? (
        <EmptyState title="No active applications" description="Once you apply for a vacancy, you can monitor every recruitment milestone here." />
      ) : (
        <div className="space-y-5">
          {apps.map((app) => {
            const currentIdx = STAGES.indexOf(app.status);
            return (
              <div key={app._id} className="card card-3d-hover p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E4] pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#000000]">{app.vacancyId?.title || 'Vacancy'}</h3>
                    <p className="text-xs text-[#747474]">{app.vacancyId?.department} • Applied on {formatDate(app.createdAt)}</p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {STAGES.map((stage, idx) => {
                    const completed = app.status !== 'Rejected' && (currentIdx >= idx || (app.status === 'OnHold' && idx <= 1));
                    return (
                      <div key={stage} className="flex items-center gap-2.5">
                        {completed ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#E91D27]" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-[#C6C6C6]" />
                        )}
                        <span className={`text-sm font-medium ${completed ? 'text-[#000000]' : 'text-[#A2A2A2]'}`}>{stage}</span>
                      </div>
                    );
                  })}
                </div>

                {app.offerLetterText && (
                  <div className="mt-6 rounded-xl border border-[#E91D27]/25 bg-[#FAFAFA] p-4">
                    <h4 className="text-sm font-bold text-[#E91D27]">Official Offer Letter</h4>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-xs text-[#171717]">{app.offerLetterText}</pre>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ApplicationTrackingPage;
