// PB12 & PB13: CV upload validation and candidate application submission
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';

const ApplicationConfirmationPage = () => {
  const { state } = useLocation();
  const app = state?.application;
  const vacancy = state?.vacancy;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="card p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#E91D27]/25 bg-[#E91D27]/[0.08] text-[#E91D27] shadow-[0_8px_24px_-6px_rgba(233,29,39,0.28)]">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-[#000000]">Application Submitted!</h1>
        <p className="mt-2 text-sm text-[#747474]">
          Thank you for applying{vacancy ? ` for ${vacancy.title}` : ''}. Your CV has been safely received and queued for HR review.
        </p>

        {app && (
          <div className="mt-6 space-y-2 rounded-xl border border-[#E4E4E4] bg-[#FAFAFA] p-5 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-[#747474]">Application ID</span>
              <span className="font-mono text-xs font-semibold text-[#E91D27]">{app._id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#747474]">Candidate</span>
              <span className="font-semibold text-[#000000]">{app.candidateName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#747474]">Current Stage</span>
              <StatusBadge status={app.status} />
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/candidate/applications" className="btn-primary">
            Track My Application <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/careers" className="btn-secondary">
            Browse More Jobs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ApplicationConfirmationPage;
