import { motion } from 'framer-motion';
import { FiTarget, FiEye, FiHeart, FiShield, FiUsers, FiZap } from 'react-icons/fi';

const benefits = [
  { icon: FiShield, title: 'Verified Profiles', desc: 'Every member can verify their identity for a safer experience.' },
  { icon: FiUsers, title: 'Real Connections', desc: 'No bots, no spam — just genuine people looking for genuine partners.' },
  { icon: FiZap, title: 'Instant Matching', desc: 'Our smart filters help you find compatible partners in seconds.' },
  { icon: FiHeart, title: 'Built on Trust', desc: 'Reviews and ratings ensure accountability across the community.' },
];

export default function About() {
  return (
    <div>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-extrabold mb-6">
          We believe everyone deserves <span className="gradient-text">the right partner</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-lg" style={{ color: 'var(--text-secondary)' }}
        >
          PartnerHub started with a simple frustration: finding a reliable badminton partner shouldn't be this hard.
          Today, we help thousands of people find partners for sports, fitness, learning, travel, and work — every single day.
        </motion.p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="card p-8">
            <FiTarget size={28} className="mb-4" style={{ color: 'var(--brand)' }} />
            <h3 className="text-xl font-bold mb-3">Our Mission</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              To make it effortless for anyone to find the right person for any activity, skill, or goal — breaking down the barriers of isolation in a hyper-connected world.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="card p-8">
            <FiEye size={28} className="mb-4" style={{ color: 'var(--accent-500)' }} />
            <h3 className="text-xl font-bold mb-3">Our Vision</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              A world where finding a workout buddy, a mentor, a travel companion, or a co-founder is as easy as a few taps — and where every connection is built on trust.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-14">
          <h2 className="section-title mb-3">Our Story</h2>
          <p className="section-subtitle mx-auto">
            PartnerHub was founded in 2022 by a group of friends who struggled to find consistent gym and sports partners.
            What started as a small WhatsApp group grew into a platform serving over 50,000 active members across India,
            spanning eight major categories — from sports and fitness to professional collaboration.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="section-title mb-3">Why People Choose PartnerHub</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-6 text-center"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: 'var(--brand-light)' }}>
                <b.icon size={20} style={{ color: 'var(--brand)' }} />
              </div>
              <h4 className="font-bold mb-2">{b.title}</h4>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
