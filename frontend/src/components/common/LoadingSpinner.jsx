const LoadingSpinner = ({ label = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-16 text-[#747474]">
    <div className="relative flex h-14 w-14 items-center justify-center">
      <div className="absolute inset-0 rounded-full border-4 border-[#F2F2F2]" />
      <div className="absolute inset-0 animate-orbit-spin rounded-full border-4 border-transparent border-t-[#E91D27] border-r-[#171717]" />
      <div className="h-4 w-4 animate-pulse rounded-full bg-[#E91D27] shadow-[0_0_16px_rgba(233,29,39,0.55)]" />
    </div>
    <p className="mt-4 text-sm font-semibold tracking-wide text-[#171717]">{label}</p>
  </div>
);

export default LoadingSpinner;
