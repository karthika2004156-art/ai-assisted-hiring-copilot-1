import { ShieldCheck, Sparkles, Cpu, UserCheck } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';
import surgeTechCoreImg from '../../assets/images/surge-tech-core.jpg';

const Hero3DOrbital = () => (
  <Tilt3DCard maxTilt={5} className="w-full">
    <div className="glass-dark group relative overflow-hidden rounded-3xl border border-white/15 p-6 sm:p-8">
      {/* Surge Technology Visual Backdrop */}
      <img
        src={surgeTechCoreImg}
        alt="Surge Global Neural Talent Core"
        className="surge-img-zoom pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#171717]/80 via-[#171717]/55 to-[#171717]/95" />

      {/* Subtle Crimson Ambient Pulse */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full bg-[#E91D27]/25 blur-3xl" />

      {/* Header Chip */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#E91D27]">
            Neural Talent Core
          </p>
          <p className="mt-0.5 text-sm font-bold text-white">AI-Assisted Recruitment Engine</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2F2F2]/15 bg-[#171717]/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
          <span className="h-2 w-2 animate-ping rounded-full bg-[#E91D27]" />
          Human-Controlled
        </span>
      </div>

      {/* 3D Kinetic Core Visual */}
      <div className="relative z-10 my-6 flex h-56 items-center justify-center sm:h-64">
        {/* Outer Orbit Ring */}
        <div className="absolute h-52 w-52 animate-orbit-slow rounded-full border border-dashed border-white/25 sm:h-60 sm:w-60">
          <div className="absolute -top-2.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-[#E91D27] shadow-[0_0_18px_rgba(233,29,39,0.8)]">
            <Sparkles className="h-3 w-3 text-white" />
          </div>
          <div className="absolute -bottom-2.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.65)]">
            <ShieldCheck className="h-3 w-3 text-[#171717]" />
          </div>
        </div>

        {/* Middle Ring */}
        <div className="absolute h-40 w-40 animate-orbit-slow-reverse rounded-full border border-[#E91D27]/50 shadow-[0_0_28px_rgba(233,29,39,0.22)] sm:h-44 sm:w-44">
          <div className="absolute left-0 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E91D27] shadow-[0_0_12px_#E91D27]" />
        </div>

        {/* Central Surge Crimson Core Emblem */}
        <div className="relative z-10 flex h-24 w-24 animate-float-slow items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-[#E91D27] via-[#C81822] to-[#680D11] shadow-[0_18px_40px_-8px_rgba(233,29,39,0.75)]">
          <div className="absolute inset-1.5 rounded-xl border border-white/15 bg-black/15" />
          <Cpu className="relative h-8 w-8 text-white drop-shadow-md" />
        </div>

        {/* Floating Telemetry Chips */}
        <div className="absolute left-0 top-4 animate-float-slow rounded-xl border border-[#F2F2F2]/15 bg-[#171717]/75 px-3.5 py-2 text-xs shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
          <p className="font-bold text-white">PII Anonymised</p>
          <p className="text-[10px] text-[#C6C6C6]">Bias-Free Evaluation</p>
        </div>

        <div className="absolute bottom-3 right-0 animate-float-reverse rounded-xl border border-[#F2F2F2]/15 bg-[#171717]/75 px-3.5 py-2 text-xs shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:translate-y-0.5">
          <div className="flex items-center gap-1.5 font-bold text-white">
            <UserCheck className="h-3.5 w-3.5 text-[#E91D27]" /> Explainable Match
          </div>
          <p className="text-[10px] text-[#C6C6C6]">Prompt Injection Guard</p>
        </div>
      </div>

      {/* Bottom Governance Highlights */}
      <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center text-[11px]">
        <div className="rounded-xl border border-[#F2F2F2]/10 bg-[#171717]/70 p-2.5 backdrop-blur-sm transition-colors duration-300 hover:border-[#E91D27]/60">
          <p className="font-extrabold text-white">PDF / DOCX</p>
          <p className="text-[#C6C6C6]">Protected Storage</p>
        </div>
        <div className="rounded-xl border border-[#F2F2F2]/10 bg-[#171717]/70 p-2.5 backdrop-blur-sm transition-colors duration-300 hover:border-[#E91D27]/60">
          <p className="font-extrabold text-[#E91D27]">5 Portals</p>
          <p className="text-[#C6C6C6]">Role-Isolated</p>
        </div>
        <div className="rounded-xl border border-[#F2F2F2]/10 bg-[#171717]/70 p-2.5 backdrop-blur-sm transition-colors duration-300 hover:border-[#E91D27]/60">
          <p className="font-extrabold text-white">FR01–FR09</p>
          <p className="text-[#C6C6C6]">Full Audit Trail</p>
        </div>
      </div>
    </div>
  </Tilt3DCard>
);

export default Hero3DOrbital;
