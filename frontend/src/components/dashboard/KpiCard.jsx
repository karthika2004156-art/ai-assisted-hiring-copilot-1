import Tilt3DCard from '../common/Tilt3DCard';

const KpiCard = ({ title, value, subtitle, icon: Icon, accent = 'orange' }) => {
  const accentMap = {
    blue: {
      icon: 'bg-[#E91D27] text-white shadow-[0_8px_20px_-6px_rgba(233,29,39,0.55)]',
      bar: 'from-[#E91D27] to-[#C81822]',
      glow: 'bg-[#E91D27]/10'
    },
    orange: {
      icon: 'bg-[#E91D27] text-white shadow-[0_8px_20px_-6px_rgba(233,29,39,0.55)]',
      bar: 'from-[#E91D27] to-[#C81822]',
      glow: 'bg-[#E91D27]/10'
    },
    green: {
      icon: 'bg-[#171717] text-white shadow-[0_8px_20px_-6px_rgba(23,23,23,0.4)]',
      bar: 'from-[#171717] to-[#E91D27]',
      glow: 'bg-[#171717]/10'
    },
    navy: {
      icon: 'bg-[#F4F4F4] text-[#171717] border border-[#E4E4E4]',
      bar: 'from-[#171717] to-[#747474]',
      glow: 'bg-[#171717]/8'
    },
    amber: {
      icon: 'bg-[#E91D27]/10 text-[#E91D27] border border-[#E91D27]/25',
      bar: 'from-[#E91D27] to-[#680D11]',
      glow: 'bg-[#E91D27]/10'
    },
    rose: {
      icon: 'bg-[#680D11] text-white shadow-[0_8px_20px_-6px_rgba(104,13,17,0.5)]',
      bar: 'from-[#E91D27] to-[#680D11]',
      glow: 'bg-[#E91D27]/12'
    }
  };

  const styles = accentMap[accent] || accentMap.orange;

  return (
    <Tilt3DCard maxTilt={4}>
      <div className="card card-3d-hover group relative overflow-hidden p-5">
        <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${styles.bar}`} />
        <div
          className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-50 transition-opacity duration-300 group-hover:opacity-100 ${styles.glow}`}
        />
        <div className="relative flex items-start justify-between gap-3 pt-1">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#747474]">{title}</p>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight text-[#000000]">{value ?? 0}</p>
            {subtitle && <p className="mt-1.5 text-xs font-medium text-[#747474]">{subtitle}</p>}
          </div>
          {Icon && (
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ease-surge-spring group-hover:scale-110 group-hover:-rotate-3 ${styles.icon}`}
            >
              <Icon className="h-5 w-5" />
            </div>
          )}
        </div>
      </div>
    </Tilt3DCard>
  );
};

export default KpiCard;
