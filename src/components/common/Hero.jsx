import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import SearchBar from '../common/SearchBar';

const floatingTags = [
  { label: '🏸 Badminton', top: '12%', left: '4%', delay: 0 },
  { label: '💪 Gym Buddy', top: '68%', left: '2%', delay: 0.3 },
  { label: '✈️ Travel', top: '20%', right: '4%', delay: 0.6 },
  { label: '👨‍🏫 Tutor', top: '70%', right: '3%', delay: 0.9 },
];

export default function Hero() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/browse-requests?q=${encodeURIComponent(query)}&loc=${encodeURIComponent(location)}`);
  };

  return (
    <section className="relative overflow-hidden pt-16 pb-24 px-4 sm:px-6 lg:px-8">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99,102,241,0.15), transparent)',
        }}
      />
      <div className="hidden lg:block">
        {floatingTags.map((tag, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: [0, -12, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: tag.delay },
              y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: tag.delay },
            }}
            className="absolute card px-4 py-2.5 text-sm font-semibold z-10"
            style={{ top: tag.top, left: tag.left, right: tag.right }}
          >
            {tag.label}
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-sm font-semibold"
          style={{ background: 'var(--brand-light)', color: 'var(--brand)' }}
        >
          🎉 Trusted by 50,000+ people across India
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]"
        >
          Find the <span className="gradient-text">Right Person</span><br />
          for Every Need
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg max-w-xl mx-auto mb-10"
          style={{ color: 'var(--text-secondary)' }}
        >
          From badminton partners to business co-founders — connect with the perfect match for sports, learning, travel, and work.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <SearchBar
            value={query}
            onChange={setQuery}
            location={location}
            onLocationChange={setLocation}
            onSubmit={handleSearch}
            placeholder="Search badminton, gym, tutor, travel..."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-2 mt-6"
        >
          <span className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Popular:</span>
          {['Badminton', 'Gym Partner', 'Study Buddy', 'Travel', 'Freelancer'].map((t) => (
            <button
              key={t}
              onClick={() => { setQuery(t); navigate(`/browse-requests?q=${t}`); }}
              className="chip"
            >
              {t}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
