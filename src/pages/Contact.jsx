import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import { Input, Textarea, Select } from '../components/ui/FormFields';
import Button from '../components/ui/Button';
import Accordion from '../components/common/Accordion';
import { useToast } from '../context/ToastContext';
import { faqs } from '../data/reviews';

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const { showToast } = useToast();

  const onSubmit = async (data) => {
    await new Promise((res) => setTimeout(res, 900));
    showToast("Message sent! We'll get back to you within 24 hours.");
    reset();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h1 className="text-3xl font-extrabold mb-3">Get in Touch</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Have questions, feedback, or partnership ideas? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-5">
          {[
            { icon: FiMail, title: 'Email Us', detail: 'support@partnerhub.com' },
            { icon: FiPhone, title: 'Call Us', detail: '+91 98765 43210' },
            { icon: FiMapPin, title: 'Visit Us', detail: 'Koramangala, Bengaluru, Karnataka, India' },
          ].map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card p-5 flex items-center gap-4"
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'var(--brand-light)' }}>
                <item.icon size={18} style={{ color: 'var(--brand)' }} />
              </div>
              <div>
                <p className="font-semibold text-sm">{item.title}</p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item.detail}</p>
              </div>
            </motion.div>
          ))}
          <div className="card overflow-hidden h-48">
            <img src="https://picsum.photos/seed/bengaluru-map/600/300" alt="Location map" className="w-full h-full object-cover" />
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit(onSubmit)}
          className="lg:col-span-3 card p-7 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Full Name" placeholder="Your name" error={errors.name?.message} {...register('name', { required: 'Name is required' })} />
            <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email', { required: 'Email is required' })} />
          </div>
          <Select
            label="Subject"
            options={['General Inquiry', 'Technical Support', 'Partnership', 'Report an Issue', 'Feedback']}
            {...register('subject')}
          />
          <Textarea label="Message" rows={5} placeholder="Tell us how we can help..." error={errors.message?.message} {...register('message', { required: 'Message is required' })} />
          <Button type="submit" loading={isSubmitting} className="w-full justify-center" icon={FiSend}>
            Send Message
          </Button>
        </motion.form>
      </div>

      <div className="max-w-3xl mx-auto mt-24">
        <h2 className="section-title text-center mb-10">Quick Answers</h2>
        <Accordion items={faqs} />
      </div>
    </div>
  );
}
