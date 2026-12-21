const PageHeader = ({ title, subtitle, actions }) => (
  <div className="card mb-7 flex flex-col gap-4 border-[#E4E4E4] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-start gap-3.5">
      <div className="mt-1 hidden h-8 w-1 rounded-full bg-[#E91D27] sm:block" />
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#000000]">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-[#747474]">{subtitle}</p>}
      </div>
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
  </div>
);

export default PageHeader;
