import { AlertTriangle } from 'lucide-react';

const ErrorAlert = ({ message }) => {
  if (!message) return null;
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#E91D27]/30 bg-[#E91D27]/[0.06] px-4 py-3 text-sm text-[#680D11]">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E91D27]" />
      <span>{message}</span>
    </div>
  );
};

export default ErrorAlert;
