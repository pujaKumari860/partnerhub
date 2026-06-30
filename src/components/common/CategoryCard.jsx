import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

export default function CategoryCard({ category, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.3) }}
    >
      <Link to={`/categories/${category.id}`} className="card group p-6 flex flex-col h-full relative overflow-hidden">
        <div
          className="absolute -right-6 -top-6 w-28 h-28 rounded-full opacity-10 transition-transform group-hover:scale-125"
          style={{ background: category.color }}
        />
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 relative z-10"
          style={{ background: `${category.color}1A` }}
        >
          {category.icon}
        </div>
        <h3 className="font-bold text-lg mb-1.5 relative z-10">{category.name}</h3>
        <p className="text-sm mb-4 flex-1 relative z-10" style={{ color: 'var(--text-secondary)' }}>
          {category.description}
        </p>
        <div className="flex items-center justify-between relative z-10">
          <span className="text-xs font-semibold" style={{ color: category.color }}>
            {category.count} active
          </span>
          <FiArrowRight size={16} className="transition-transform group-hover:translate-x-1" style={{ color: category.color }} />
        </div>
      </Link>
    </motion.div>
  );
}
