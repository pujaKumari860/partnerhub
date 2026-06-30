import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiSearch, FiUserCheck, FiMessageCircle, FiArrowRight,
  FiUsers, FiTrendingUp, FiShield, FiStar
} from 'react-icons/fi';
import Hero from '../components/common/Hero';
import CategoryCard from '../components/common/CategoryCard';
import RequestCard from '../components/common/RequestCard';
import UserCard from '../components/common/UserCard';
import Accordion from '../components/common/Accordion';
import Button from '../components/ui/Button';
import { categories } from '../data/categories';
import { requests } from '../data/requests';
import { users } from '../data/users';
import { testimonials, faqs } from '../data/reviews';

const steps = [
  { icon: FiSearch, title: 'Search & Discover', desc: 'Browse thousands of requests or people across 8+ categories near you.' },
  { icon: FiUserCheck, title: 'Connect & Match', desc: 'Apply to requests or message people directly. Build trust with verified profiles.' },
  { icon: FiMessageCircle, title: 'Chat & Meet', desc: 'Use in-app messaging to coordinate, then meet up and start your journey together.' },
];

const stats = [
  { icon: FiUsers, value: '50K+', label: 'Active Members' },
  { icon: FiTrendingUp, value: '12K+', label: 'Successful Matches' },
  { icon: FiShield, value: '98%', label: 'Verified Profiles' },
  { icon: FiStar, value: '4.8/5', label: 'Average Rating' },
];

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Stats Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-20">
        <div className="card p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <s.icon className="mx-auto mb-2" size={20} style={{ color: 'var(--brand)' }} />
              <p className="text-2xl font-extrabold">{s.value}</p>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="section-title mb-2">Popular Categories</h2>
            <p className="section-subtitle">Explore what people are looking for right now.</p>
          </div>
          <Link to="/categories" className="hidden sm:flex items-center gap-1 text-sm font-semibold" style={{ color: 'var(--brand)' }}>
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-title mb-3">How PartnerHub Works</h2>
            <p className="section-subtitle mx-auto">Three simple steps to find your perfect partner.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center relative"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-brand-500/25">
                  <step.icon size={26} className="text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-sm max-w-xs mx-auto" style={{ color: 'var(--text-secondary)' }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Requests */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="section-title mb-2">Featured Requests</h2>
            <p className="section-subtitle">Fresh requests from the community.</p>
          </div>
          <Link to="/browse-requests" className="hidden sm:flex items-center gap-1 text-sm font-semibold" style={{ color: 'var(--brand)' }}>
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {requests.slice(0, 4).map((r, i) => (
            <RequestCard key={r.id} request={r} index={i} />
          ))}
        </div>
      </section>

      {/* Featured Users */}
      <section className="py-24" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="section-title mb-2">Featured Members</h2>
              <p className="section-subtitle">Top-rated people ready to connect.</p>
            </div>
            <Link to="/browse-people" className="hidden sm:flex items-center gap-1 text-sm font-semibold" style={{ color: 'var(--brand)' }}>
              View all <FiArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {users.slice(0, 4).map((u, i) => (
              <UserCard key={u.id} user={u} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-14">
          <h2 className="section-title mb-3">Loved by Our Community</h2>
          <p className="section-subtitle mx-auto">Real stories from real connections.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-6"
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <FiStar key={idx} size={14} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm mb-5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{t.role}, {t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Frequently Asked Questions</h2>
            <p className="section-subtitle mx-auto">Everything you need to know about PartnerHub.</p>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl p-12 sm:p-16 text-center overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5, #7c3aed)' }}
        >
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 30% 20%, white, transparent 50%)' }} />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 relative z-10">
            Ready to find your perfect partner?
          </h2>
          <p className="text-white/85 max-w-lg mx-auto mb-8 relative z-10">
            Join 50,000+ people who've already found their match on PartnerHub. It's free to get started.
          </p>
          <Link to="/register" className="relative z-10 inline-block ">
            <Button size="lg" className="!bg-slate-950">
              Get Started Free <FiArrowRight size={18} />
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
