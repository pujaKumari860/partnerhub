import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiMail, FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import { Input } from '../components/ui/FormFields';
import Button from '../components/ui/Button';

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState('');

  const onSubmit = async (data) => {
    await new Promise((res) => setTimeout(res, 900));
    setEmail(data.email);
    setSent(true);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card w-full max-w-md p-8">
        {!sent ? (
          <>
            <div className="text-center mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-xl mx-auto mb-4">
                P
              </div>
              <h1 className="text-2xl font-extrabold mb-1.5">Forgot Password?</h1>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Enter your email and we'll send you a reset link.
              </p>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Email"
                type="email"
                icon={FiMail}
                placeholder="you@example.com"
                error={errors.email?.message}
                {...register('email', { required: 'Email is required' })}
              />
              <Button type="submit" loading={isSubmitting} className="w-full justify-center">
                Send Reset Link
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: 'rgba(34,197,94,0.12)' }}>
              <FiCheckCircle size={28} className="text-green-500" />
            </div>
            <h2 className="text-xl font-bold mb-2">Check your email</h2>
            <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
              We've sent a password reset link to <strong>{email}</strong>. The link will expire in 1 hour.
            </p>
            <Button variant="secondary" onClick={() => setSent(false)} className="w-full justify-center">
              Resend Email
            </Button>
          </div>
        )}
        <Link to="/login" className="flex items-center justify-center gap-1.5 text-sm font-semibold mt-6" style={{ color: 'var(--text-secondary)' }}>
          <FiArrowLeft size={14} /> Back to Login
        </Link>
      </motion.div>
    </div>
  );
}
