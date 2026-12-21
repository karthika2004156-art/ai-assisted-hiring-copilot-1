import { useEffect, useState } from 'react';
import { authAPI } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import ErrorAlert from '../../components/common/ErrorAlert';

const CandidateProfilePage = () => {
  const { user, refreshProfile } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', phone: '', skills: '', bio: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        phone: user.phone || '',
        skills: Array.isArray(user.skills) ? user.skills.join(', ') : '',
        bio: user.bio || ''
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await authAPI.updateProfile({
        name: form.name,
        phone: form.phone,
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
        bio: form.bio
      });
      await refreshProfile();
      showToast('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title="My Profile" subtitle="Keep your contact details and skills up to date." />
      <ErrorAlert message={error} />

      <form onSubmit={handleSubmit} className="card space-y-5 p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#171717]">Full Name</label>
            <input required className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#171717]">Email Address</label>
            <input disabled className="input-field opacity-60" value={user?.email || ''} />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-[#171717]">Phone Number</label>
          <input className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-[#171717]">Skills (comma-separated)</label>
          <input className="input-field" placeholder="React, Node.js, MongoDB" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-[#171717]">Professional Summary</label>
          <textarea rows={4} className="input-field" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        </div>

        <div className="flex justify-end">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CandidateProfilePage;
