import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { FiImage } from 'react-icons/fi';
import { Input, Textarea, Select } from '../components/ui/FormFields';
import Button from '../components/ui/Button';
import { categories } from '../data/categories';
import { useToast } from '../context/ToastContext';

export default function CreateRequest() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    await new Promise((res) => setTimeout(res, 900));
    showToast('Request published successfully! 🎉');
    navigate('/my-requests');
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-extrabold mb-1">Create a Request</h1>
      <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>Tell the community what kind of partner you're looking for.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="card p-6 space-y-5">
          <Input
            label="Title"
            placeholder="e.g. Looking for a Badminton Partner – Weekends"
            error={errors.title?.message}
            {...register('title', { required: 'Title is required' })}
          />
          <Textarea
            label="Description"
            rows={5}
            placeholder="Describe what you're looking for, expectations, and any details..."
            error={errors.description?.message}
            {...register('description', { required: 'Description is required' })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Select label="Category" options={categories.map((c) => c.name)} {...register('category')} />
            <Input label="Location" placeholder="City, Area" {...register('location')} />
          </div>
        </div>

        <div className="card p-6 space-y-5">
          <h3 className="font-bold">Scheduling</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Date" placeholder="e.g. Every Weekend" {...register('date')} />
            <Input label="Time" placeholder="e.g. 7:00 AM – 9:00 AM" {...register('time')} />
          </div>
        </div>

        <div className="card p-6 space-y-5">
          <h3 className="font-bold">Preferences</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Select label="Skill Level" options={['Any', 'Beginner', 'Intermediate', 'Advanced', 'Expert']} {...register('skillLevel')} />
            <Input label="Budget" placeholder="e.g. Free, ₹500/hr, Shared" {...register('budget')} />
            <Select label="Gender Preference" options={['Any', 'Male', 'Female']} {...register('genderPreference')} />
            <Input label="Age Preference" placeholder="e.g. 20-35" {...register('agePreference')} />
          </div>
          <Select label="Visibility" options={['Public', 'Connections Only', 'Private']} {...register('visibility')} />
        </div>

        <div className="card p-6">
          <h3 className="font-bold mb-4">Cover Image</h3>
          <label className="flex flex-col items-center justify-center gap-2 h-40 rounded-xl border-2 border-dashed cursor-pointer transition-colors hover:border-brand-500" style={{ borderColor: 'var(--border)' }}>
            <FiImage size={28} style={{ color: 'var(--text-tertiary)' }} />
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Click to upload an image</span>
            <input type="file" className="hidden" accept="image/*" />
          </label>
        </div>

        <div className="flex gap-3">
          <Button type="submit" loading={isSubmitting} className="flex-1 justify-center">Publish Request</Button>
          <Button type="button" variant="secondary" className="flex-1 justify-center">Save as Draft</Button>
        </div>
      </form>
    </div>
  );
}
