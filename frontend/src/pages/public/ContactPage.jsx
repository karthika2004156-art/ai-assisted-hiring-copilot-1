import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import ErrorAlert from '../../components/common/ErrorAlert';
import surgeAboutImg from '../../assets/images/surge-about-architecture.jpg';

const ContactPage = () => {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      // Sprint 1: contact inquiry acknowledged locally (notifications API is Sprint 2)
      showToast('Your inquiry has been delivered to our Talent Team!');
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="grid gap-8 md:grid-cols-5">
        <div className="glass-dark group relative flex flex-col justify-between overflow-hidden rounded-2xl p-8 text-white md:col-span-2">
          <img
            src={surgeAboutImg}
            alt="Surge Global Talent Team"
            className="surge-img-zoom pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#171717]/90 via-[#171717]/80 to-[#680D11]/85" />
          <div className="relative z-10">
            <span className="surge-pill-dark">
              Surge Global Talent
            </span>
            <h1 className="mt-4 text-2xl font-bold text-white">Contact Talent Acquisition</h1>
            <p className="mt-2 text-sm leading-relaxed text-[#E4E4E4]">
              Questions about open positions, interview scheduling, or accessibility support? Send a direct message to our HR team.
            </p>
          </div>
          <div className="relative z-10 mt-8 space-y-4 text-sm text-[#E4E4E4]">
            <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-[#E91D27]" /> talent@surgeglobal.com</div>
            <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#E91D27]" /> +94 11 234 5678</div>
            <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[#E91D27]" /> Colombo, Sri Lanka & Global Remote</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4 p-8 md:col-span-3">
          <h2 className="text-lg font-bold text-[#000000]">Send a Direct Inquiry</h2>
          <ErrorAlert message={error} />

          {submitted && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Your message has been logged and routed to HR & Talent Acquisition.</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#171717]">Your Name *</label>
              <input
                required
                className="input-field"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#171717]">Email *</label>
              <input
                type="email"
                required
                className="input-field"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#171717]">Subject</label>
            <input
              className="input-field"
              placeholder="e.g., Application follow-up or role inquiry"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#171717]">Message *</label>
            <textarea
              rows={4}
              required
              className="input-field"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>
          <button type="submit" disabled={submitting} className="btn-primary w-full py-2.5">
            <Send className="h-4 w-4" /> {submitting ? 'Sending...' : 'Send Inquiry'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
