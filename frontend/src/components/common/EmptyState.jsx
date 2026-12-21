import { Inbox } from 'lucide-react';

const EmptyState = ({ title = 'No records found', description = 'There is nothing to display here yet.', action }) => (
  <div className="card flex flex-col items-center justify-center border-dashed border-[#E4E4E4] px-6 py-14 text-center">
    <div className="flex h-14 w-14 animate-float-slow items-center justify-center rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] text-[#E91D27] shadow-[0_8px_24px_-8px_rgba(233,29,39,0.22)]">
      <Inbox className="h-6 w-6" />
    </div>
    <h3 className="mt-4 text-base font-bold text-[#000000]">{title}</h3>
    <p className="mt-1 max-w-md text-sm text-[#747474]">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
