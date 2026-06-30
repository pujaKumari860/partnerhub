import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative w-14 h-8 rounded-full p-1 transition-colors duration-300"
      style={{ background: isDark ? 'var(--brand)' : 'var(--bg-tertiary)' }}
    >
      <motion.div
        className="w-6 h-6 rounded-full flex items-center justify-center bg-white shadow-md"
        animate={{ x: isDark ? 24 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        {isDark ? <FiMoon size={13} className="text-indigo-600" /> : <FiSun size={13} className="text-amber-500" />}
      </motion.div>
    </button>
  );
}
