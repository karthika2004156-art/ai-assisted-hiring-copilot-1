import { STATUS_COLORS } from '../../utils/constants';

const StatusBadge = ({ status, className = '' }) => {
  const color = STATUS_COLORS[status] || 'bg-[#F4F4F4] text-[#171717] border-[#E4E4E4]';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${color} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-85" />
      {status}
    </span>
  );
};

export default StatusBadge;
