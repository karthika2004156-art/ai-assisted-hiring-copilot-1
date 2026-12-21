import { useEffect, useState } from 'react';
import { ShieldCheck, KeyRound, User } from 'lucide-react';
import { authAPI } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import ErrorAlert from '../../components/common/ErrorAlert';
import { ROLE_LABELS } from '../../utils/constants';

const AccountSecurityPage = () => {
  const { user, refreshProfile } = useAuth();
  const { showToast } = useToast();

  const [profile, setProfile] = useState({ name: '', phone: '', department: '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPass, setSavingPass] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || '',
        phone: user.phone || '',
        department: user.department || ''
      });
    }
  }, [user]);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setError('');
    try {
      await authAPI.updateProfile(profile);
      await refreshProfile();
      showToast('Profile details updated');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError('');
    if (passwords.newPassword !== passwords.confirmPassword) {
      setError('New password and confirmation do not match');
      return;
    }
    setSavingPass(true);
    try {
      await authAPI.changePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword
      });
      showToast('Password changed successfully');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setSavingPass(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <PageHeader
        title="Account & Security"
        subtitle={`Signed in as ${user?.email} (${ROLE_LABELS[user?.role] || user?.role})`}
      />

      <ErrorAlert message={error} />

      <div className="grid gap-6 md:grid-cols-2">
        <form onSubmit={handleProfileSave} className="card space-y-4 p-6">
          <div className="flex items-center gap-2 border-b border-[#E4E4E4] pb-3">
            <User className="h-4 w-4 text-[#E91D27]" />
            <h2 className="text-base font-bold text-[#000000]">Profile Details</h2>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Full Name</label>
            <input
              required
              className="input-field"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Department</label>
            <input
              className="input-field"
              value={profile.department}
              onChange={(e) => setProfile({ ...profile, department: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Phone</label>
            <input
              className="input-field"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            />
          </div>
          <button type="submit" disabled={savingProfile} className="btn-primary w-full">
            {savingProfile ? 'Saving...' : 'Save Profile'}
          </button>
        </form>

        <form onSubmit={handlePasswordChange} className="card space-y-4 p-6">
          <div className="flex items-center gap-2 border-b border-[#E4E4E4] pb-3">
            <KeyRound className="h-4 w-4 text-[#E91D27]" />
            <h2 className="text-base font-bold text-[#000000]">Update Password</h2>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Current Password</label>
            <input
              type="password"
              required
              className="input-field"
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">New Password (min 6 chars)</label>
            <input
              type="password"
              minLength={6}
              required
              className="input-field"
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Confirm New Password</label>
            <input
              type="password"
              minLength={6}
              required
              className="input-field"
              value={passwords.confirmPassword}
              onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
            />
          </div>
          <button type="submit" disabled={savingPass} className="btn-success w-full">
            <ShieldCheck className="h-4 w-4" /> {savingPass ? 'Updating...' : 'Change Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AccountSecurityPage;
