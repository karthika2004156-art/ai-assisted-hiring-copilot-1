import RevealOnScroll from '../../components/common/RevealOnScroll';

const PrivacyPolicyPage = () => (
  <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
    <RevealOnScroll>
      <div className="card space-y-6 p-8 sm:p-10">
        <span className="inline-block rounded-full border border-[#E91D27]/25 bg-[#E91D27]/[0.07] px-3 py-1 text-xs font-semibold text-[#E91D27]">
          Trust & Governance
        </span>
        <h1 className="text-3xl font-bold text-[#000000]">Privacy & Ethical AI Policy</h1>
        <p className="text-sm leading-relaxed text-[#747474]">
          Surge Global is committed to safeguarding applicant privacy and enforcing transparent, human-controlled recruitment practices.
        </p>

        <section className="space-y-2 rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] p-5 transition-colors duration-300 hover:border-[#E91D27]/35">
          <h2 className="text-lg font-bold text-[#000000]">1. CV Document Security</h2>
          <p className="text-sm text-[#747474]">
            Uploaded PDF and DOCX resumes are stored outside public static web directories and are accessible only through authenticated, role-verified API endpoints with audit logging.
          </p>
        </section>

        <section className="space-y-2 rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] p-5 transition-colors duration-300 hover:border-[#E91D27]/35">
          <h2 className="text-lg font-bold text-[#000000]">2. PII Anonymisation & Fairness</h2>
          <p className="text-sm text-[#747474]">
            Before AI-assisted skill matching runs, personal identifiers (names, email addresses, phone numbers, social profile URLs, and protected demographic terms) are redacted. Protected characteristics are never used to score candidates.
          </p>
        </section>

        <section className="space-y-2 rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] p-5 transition-colors duration-300 hover:border-[#E91D27]/35">
          <h2 className="text-lg font-bold text-[#000000]">3. Human-in-the-Loop Decisions</h2>
          <p className="text-sm text-[#747474]">
            Our AI Copilot provides advisory skill explanations and interview question packs only. It never automatically shortlists, rejects, or selects candidates—every hiring decision remains strictly under human control.
          </p>
        </section>
      </div>
    </RevealOnScroll>
  </div>
);

export default PrivacyPolicyPage;
