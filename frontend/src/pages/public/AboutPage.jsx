import { Link } from 'react-router-dom';
import { Award, Globe2, Shield, Sparkles } from 'lucide-react';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import RevealOnScroll from '../../components/common/RevealOnScroll';
import surgeAboutImg from '../../assets/images/surge-about-architecture.jpg';

const AboutPage = () => (
  <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
    <RevealOnScroll>
      <div className="card overflow-hidden">
        <div className="group relative overflow-hidden border-b border-[#E4E4E4] bg-[#171717] p-8 text-white sm:p-10">
          <img
            src={surgeAboutImg}
            alt="Surge Global Innovation Hub"
            className="surge-img-zoom pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#171717]/95 via-[#171717]/80 to-[#680D11]/55" />
          <div className="relative z-10">
            <span className="surge-pill-dark">
              About Surge Global
            </span>
            <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Engineering Talent With <span className="text-gradient-hero">Responsible AI</span>
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#E4E4E4]">
              Surge Global builds high-impact digital products, cloud platforms, and data systems for global enterprises. Our AI-Assisted Hiring Copilot ensures every candidate receives a fair, timely, and transparent evaluation.
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { icon: Globe2, title: 'Global Delivery Teams', text: 'Collaborate across engineering, AI, product design, and consulting hubs.' },
              { icon: Shield, title: 'Ethical AI Standards', text: 'Zero automated rejections—AI assists human panels with explainable insights.' },
              { icon: Sparkles, title: 'Explainable Scoring', text: 'Every match score shows the evidence behind it—skills, experience, and education.' },
              { icon: Award, title: 'Growth Culture', text: 'Continuous mentorship, technical excellence, and transparent career paths.' }
            ].map(({ icon: Icon, title, text }) => (
              <Tilt3DCard key={title} maxTilt={4}>
                <div className="card card-3d-hover group h-full bg-[#FAFAFA] p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E4E4] bg-white text-[#E91D27] transition-all duration-300 ease-surge-spring group-hover:scale-110 group-hover:border-[#E91D27] group-hover:bg-[#E91D27] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#000000]">{title}</h3>
                  <p className="mt-1 text-sm text-[#747474]">{text}</p>
                </div>
              </Tilt3DCard>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link to="/careers" className="btn-primary">
              View Open Positions
            </Link>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  </div>
);

export default AboutPage;
