import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiLock, FiMoon, FiBell, FiShield, FiTrash2 } from 'react-icons/fi';
import { Tabs, Badge } from '../components/ui/Primitives';
import { Input } from '../components/ui/FormFields';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import ThemeToggle from '../components/layout/ThemeToggle';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const sections = [
  { value: 'profile', label: 'Profile', icon: FiUser },
  { value: 'password', label: 'Password', icon: FiLock },
  { value: 'theme', label: 'Theme', icon: FiMoon },
  { value: 'notifications', label: 'Notifications', icon: FiBell },
  { value: 'privacy', label: 'Privacy', icon: FiShield },
];

export default function Settings() {
  const [tab, setTab] = useState('profile');
  const [deleteOpen, setDeleteOpen] = useState(false);
  const { user, updateProfile, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [toggles, setToggles] = useState({
    emailNotif: true, pushNotif: true, smsNotif: false,
    profileVisible: true, showOnline: true, allowMessages: true,
  });

  const handleDelete = () => {
    logout();
    showToast('Account deleted successfully');
    navigate('/');
  };

  const Toggle = ({ active, onChange }) => (
    <button
      onClick={onChange}
      className="w-11 h-6 rounded-full p-0.5 transition-colors"
      style={{ background: active ? 'var(--brand)' : 'var(--bg-tertiary)' }}
    >
      <div className="w-5 h-5 rounded-full bg-white transition-transform" style={{ transform: active ? 'translateX(20px)' : 'translateX(0)' }} />
    </button>
  );

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-extrabold mb-1">Settings</h1>
      <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>Manage your account preferences.</p>

      <div className="flex flex-wrap gap-2 mb-8">
        {sections.map((s) => (
          <button
            key={s.value}
            onClick={() => setTab(s.value)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
            style={{
              background: tab === s.value ? 'var(--brand)' : 'var(--bg-tertiary)',
              color: tab === s.value ? 'white' : 'var(--text-secondary)',
            }}
          >
            <s.icon size={15} /> {s.label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <div className="card p-6 space-y-5">
          <h3 className="font-bold">Profile Information</h3>
          <Input label="Full Name" defaultValue={user?.name} />
          <Input label="Email" defaultValue={user?.email} type="email" />
          <Input label="Location" defaultValue={user?.location} />
          <Button onClick={() => showToast('Profile updated!')}>Save Changes</Button>
        </div>
      )}

      {tab === 'password' && (
        <div className="card p-6 space-y-5">
          <h3 className="font-bold">Change Password</h3>
          <Input label="Current Password" type="password" placeholder="••••••••" />
          <Input label="New Password" type="password" placeholder="••••••••" />
          <Input label="Confirm New Password" type="password" placeholder="••••••••" />
          <Button onClick={() => showToast('Password updated successfully!')}>Update Password</Button>
        </div>
      )}

      {tab === 'theme' && (
        <div className="card p-6">
          <h3 className="font-bold mb-4">Appearance</h3>
          <div className="flex items-center justify-between p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
            <div>
              <p className="font-semibold text-sm mb-0.5">Dark Mode</p>
              <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Switch between light and dark theme</p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      )}

      {tab === 'notifications' && (
        <div className="card p-6 space-y-1">
          <h3 className="font-bold mb-4">Notification Preferences</h3>
          {[
            { key: 'emailNotif', label: 'Email Notifications', desc: 'Receive updates via email' },
            { key: 'pushNotif', label: 'Push Notifications', desc: 'Receive in-app push notifications' },
            { key: 'smsNotif', label: 'SMS Notifications', desc: 'Receive text message alerts' },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between py-3 border-b last:border-0" style={{ borderColor: 'var(--border-subtle)' }}>
              <div>
                <p className="font-medium text-sm">{item.label}</p>
                <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{item.desc}</p>
              </div>
              <Toggle active={toggles[item.key]} onChange={() => setToggles((p) => ({ ...p, [item.key]: !p[item.key] }))} />
            </div>
          ))}
        </div>
      )}

      {tab === 'privacy' && (
        <div className="space-y-5">
          <div className="card p-6 space-y-1">
            <h3 className="font-bold mb-4">Privacy Settings</h3>
            {[
              { key: 'profileVisible', label: 'Public Profile', desc: 'Make your profile visible to everyone' },
              { key: 'showOnline', label: 'Show Online Status', desc: 'Let others see when you\'re active' },
              { key: 'allowMessages', label: 'Allow Messages', desc: 'Let anyone message you directly' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between py-3 border-b last:border-0" style={{ borderColor: 'var(--border-subtle)' }}>
                <div>
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{item.desc}</p>
                </div>
                <Toggle active={toggles[item.key]} onChange={() => setToggles((p) => ({ ...p, [item.key]: !p[item.key] }))} />
              </div>
            ))}
          </div>
          <div className="card p-6 border-2" style={{ borderColor: '#fca5a5' }}>
            <h3 className="font-bold mb-1 text-red-500">Danger Zone</h3>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <Button variant="danger" icon={FiTrash2} onClick={() => setDeleteOpen(true)}>Delete Account</Button>
          </div>
        </div>
      )}

      <Modal isOpen={deleteOpen} onClose={() => setDeleteOpen(false)} title="Delete Account" size="sm">
        <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
          This will permanently delete your account, all your requests, messages, and data. This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={handleDelete} className="flex-1 justify-center">Yes, Delete</Button>
          <Button variant="secondary" onClick={() => setDeleteOpen(false)} className="flex-1 justify-center">Cancel</Button>
        </div>
      </Modal>
    </div>
  );
}
