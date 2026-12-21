export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getScoreBadgeClass = (score = 0) => {
  if (score >= 75) return 'bg-[#E91D27]/10 text-[#E91D27] border-[#E91D27]/30';
  if (score >= 50) return 'bg-[#171717]/8 text-[#171717] border-[#171717]/20';
  return 'bg-[#F4F4F4] text-[#747474] border-[#E4E4E4]';
};
