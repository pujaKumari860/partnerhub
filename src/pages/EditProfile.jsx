import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { FiCamera, FiX } from 'react-icons/fi';
import { Input, Textarea, Select } from '../components/ui/FormFields';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function EditProfile() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: user?.name,
      bio: user?.bio,
      location: user?.location,
      availability: user?.availability,
      experience: user?.experience,
    },
  });
  const [skills, setSkills] = useState(user?.skills || []);
  const [skillInput, setSkillInput] = useState('');

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const onSubmit = async (data) => {
    await new Promise((res) => setTimeout(res, 700));
    updateProfile({ ...data, skills });
    showToast('Profile updated successfully!');
    navigate('/profile');
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-extrabold mb-1">Edit Profile</h1>
      <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>Update your information to help others find you.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="card p-6">
          <h3 className="font-bold mb-4">Profile Photo</h3>
          <div className="flex items-center gap-5">
            <img src={user?.avatar} alt={user?.name} className="w-20 h-20 rounded-2xl object-cover" />
            <button type="button" className="btn-secondary">
              <FiCamera size={15} /> Upload New Photo
            </button>
          </div>
        </div>

        <div className="card p-6 space-y-5">
          <h3 className="font-bold">Basic Information</h3>
          <Input label="Full Name" {...register('name')} />
          <Textarea label="Bio" rows={4} {...register('bio')} />
          <Input label="Location" {...register('location')} />
        </div>

        <div className="card p-6 space-y-5">
          <h3 className="font-bold">Preferences</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Select label="Availability" options={['Mornings', 'Evenings', 'Weekends', 'Flexible']} {...register('availability')} />
            <Select label="Experience Level" options={['Beginner', 'Intermediate', 'Advanced', 'Expert']} {...register('experience')} />
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-bold mb-4">Skills</h3>
          <div className="flex gap-2 mb-4">
            <input
              className="input-field"
              placeholder="Add a skill..."
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}
            />
            <Button type="button" variant="secondary" onClick={addSkill}>Add</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="chip active flex items-center gap-1.5">
                {s}
                <FiX size={12} className="cursor-pointer" onClick={() => setSkills(skills.filter((sk) => sk !== s))} />
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" className="flex-1 justify-center">Save Changes</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/profile')} className="flex-1 justify-center">Cancel</Button>
        </div>
      </form>
    </div>
  );
}
