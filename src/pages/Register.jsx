import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { Input } from '../components/ui/FormFields';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const { register: registerUser, loginWithGoogle, loading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const password = watch('password');

  const onSubmit = async (data) => {
    await registerUser({ name: data.name, email: data.email });
    showToast('Account created! Welcome to PartnerHub 🎉');
    navigate('/dashboard');
  };

  const handleGoogle = async () => {
    await loginWithGoogle();
    showToast('Account created with Google 🎉');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card w-full max-w-md p-8"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-xl mx-auto mb-4">
            P
          </div>
          <h1 className="text-2xl font-extrabold mb-1.5">Create your account</h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Join 50,000+ people finding their perfect partner.</p>
        </div>

        <button onClick={handleGoogle} className="btn-secondary w-full justify-center mb-5">
          <FcGoogle size={18} /> Continue with Google
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>OR</span>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Full Name"
            icon={FiUser}
            placeholder="Your name"
            error={errors.name?.message}
            {...register('name', { required: 'Name is required' })}
          />
          <Input
            label="Email"
            type="email"
            icon={FiMail}
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email', { required: 'Email is required' })}
          />
          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              icon={FiLock}
              placeholder="At least 8 characters"
              error={errors.password?.message}
              {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Minimum 8 characters' } })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3.5 top-[34px]"
              style={{ color: 'var(--text-tertiary)' }}
            >
              {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          </div>
          <Input
            label="Confirm Password"
            type={showPassword ? 'text' : 'password'}
            icon={FiLock}
            placeholder="Re-enter password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (v) => v === password || 'Passwords do not match',
            })}
          />
          <label className="flex items-start gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <input type="checkbox" className="custom-check mt-0.5" {...register('terms', { required: true })} />
            I agree to the <Link to="/terms" className="font-semibold" style={{ color: 'var(--brand)' }}>Terms</Link> and <Link to="/privacy-policy" className="font-semibold" style={{ color: 'var(--brand)' }}>Privacy Policy</Link>
          </label>
          <Button type="submit" loading={loading} className="w-full justify-center">
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm mt-6" style={{ color: 'var(--text-secondary)' }}>
          Already have an account? <Link to="/login" className="font-semibold" style={{ color: 'var(--brand)' }}>Log in</Link>
        </p>
      </motion.div>
    </div>
  );
}
