import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Sparkles,
  Users,
  BarChart3,
  ArrowRight,
  MapPin,
  Clock,
  Briefcase
} from 'lucide-react';
import { vacancyAPI } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import RevealOnScroll from '../../components/common/RevealOnScroll';
import Hero3DOrbital from '../../components/common/Hero3DOrbital';
import surgeHeroWaveImg from '../../assets/images/surge-hero-wave.jpg';

const HomePage = () => {
  const { isAuthenticated } = useAuth();
  const [featuredJobs, setFeaturedJobs] = useState([]);

  useEffect(() => {
    // Sprint 1 (S1-01): job positions are only visible to signed-in users.
    // Public visitors browse roles via /careers; the home screen does not expose positions before login.
    if (!isAuthenticated) {
      setFeaturedJobs([]);
      return;
    }
    vacancyAPI
      .list()
      .then((res) => {
        const published = (res.data?.data || []).filter((v) => v.status === 'Published');
        setFeaturedJobs(published.slice(0, 3));
      })
      .catch(() => {});
  }, [isAuthenticated]);

  const pillars = [
    {
      icon: Sparkles,
      title: 'Explainable AI Screening',
      desc: 'Automated PDF & DOCX CV extraction with transparent skill matching—never black-box rejection.'
    },
    {
      icon: ShieldCheck,
      title: 'Bias & Prompt-Injection Defense',
      desc: 'PII anonymisation and adversarial prompt detection protect fairness and system integrity.'
    },
    {
      icon: Users,
      title: 'Human-in-the-Loop Control',
      desc: 'AI assists with scoring and question packs while HR, Interviewers, and Hiring Managers make every decision.'
    },
    {
      icon: BarChart3,
      title: 'Executive Recruitment Analytics',
      desc: 'Real-time MongoDB pipeline metrics, time-to-hire insights, and exportable CSV/PDF reports.'
    }
  ];

  return (
    <div>
      {/* Hero Section — Surge Global Crimson Undulating Visual */}
      <section className="relative overflow-hidden border-b border-[#E4E4E4] bg-[#171717] text-white">
        <img
          src={surgeHeroWaveImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full animate-hero-wave object-cover opacity-85"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#680D11]/85 via-[#171717]/75 to-[#090404]/90" />
        <div className="pointer-events-none absolute -left-32 -top-24 h-96 w-96 animate-float-slow rounded-full bg-[#E91D27]/30 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-32 right-1/4 h-96 w-96 animate-float-reverse rounded-full bg-[#680D11]/35 blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="animate-slide-up-fade">
            <span className="surge-pill-dark">
              <Sparkles className="h-3.5 w-3.5 text-[#E91D27]" /> Surge Global Talent Acquisition Platform
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Hire Faster with <span className="text-gradient-hero">Ethical, Transparent</span> AI
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E4E4E4] sm:text-lg">
              Unify requisition approvals, privacy-first CV screening, structured technical interviews, and executive hiring decisions in one secure workspace.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/careers" className="btn-primary px-7 py-3.5 text-base">
                Explore Open Roles <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="btn-glass px-7 py-3.5 text-base">
                Candidate Sign In
              </Link>
            </div>
          </div>

          <Hero3DOrbital />
        </div>
      </section>

      {/* Live Featured Vacancies */}
      {featuredJobs.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#E91D27]">Now Hiring</span>
                <h2 className="mt-1 text-2xl font-bold text-[#000000] sm:text-3xl">Featured Open Positions</h2>
              </div>
              <Link
                to="/careers"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] transition-colors duration-300 hover:text-[#E91D27]"
              >
                View All Roles <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredJobs.map((job, idx) => (
              <RevealOnScroll key={job._id} delay={idx * 90}>
                <Tilt3DCard maxTilt={4} className="h-full">
                  <div className="card card-3d-hover flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-[#E91D27]/25 bg-[#E91D27]/[0.07] px-3 py-0.5 text-xs font-semibold text-[#E91D27]">
                          {job.department}
                        </span>
                        <span className="text-xs font-semibold text-[#747474]">{job.employmentType || 'Full-Time'}</span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-[#000000]">{job.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-[#747474]">{job.description || job.responsibilities}</p>
                    </div>

                    <div className="mt-5 border-t border-[#E4E4E4] pt-4">
                      <div className="mb-4 flex flex-wrap gap-3 text-xs text-[#747474]">
                        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-[#E91D27]" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-[#E91D27]" /> {job.experienceYears}+ yrs</span>
                        <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5 text-[#E91D27]" /> {job.salaryRange}</span>
                      </div>
                      <Link to={`/apply/${job._id}`} className="btn-primary w-full">
                        Apply Now <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </Tilt3DCard>
              </RevealOnScroll>
            ))}
          </div>
        </section>
      )}

      {/* Feature Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E91D27]">Platform Capabilities</span>
            <h2 className="mt-1 text-3xl font-bold text-[#000000]">Built for Enterprise Recruitment</h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#747474]">
              Every workflow from vacancy requisition and approval to interview rubrics and offer letters operates with full auditability.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, desc }, idx) => (
            <RevealOnScroll key={title} delay={idx * 80}>
              <Tilt3DCard maxTilt={5} className="h-full">
                <div className="card card-3d-hover group h-full p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E4E4E4] bg-[#FAFAFA] text-[#E91D27] transition-all duration-300 ease-surge-spring group-hover:scale-110 group-hover:border-[#E91D27] group-hover:bg-[#E91D27] group-hover:text-white group-hover:shadow-[0_10px_24px_-6px_rgba(233,29,39,0.5)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#000000]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#747474]">{desc}</p>
                </div>
              </Tilt3DCard>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
