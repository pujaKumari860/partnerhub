import { Link } from 'react-router-dom';
import { FiTwitter, FiInstagram, FiLinkedin, FiYoutube, FiMail, FiArrowRight } from 'react-icons/fi';

const footerLinks = {
  Platform: [
    { label: 'Browse Requests', to: '/browse-requests' },
    { label: 'Browse People', to: '/browse-people' },
    { label: 'Categories', to: '/categories' },
    { label: 'How It Works', to: '/about' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Careers', to: '/about' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms' },
  ],
  Account: [
    { label: 'Login', to: '/login' },
    { label: 'Register', to: '/register' },
    { label: 'Dashboard', to: '/dashboard' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t mt-24" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-lg">
                P
              </div>
              <span className="text-lg font-extrabold">PartnerHub</span>
            </Link>
            <p className="text-sm mb-5 max-w-xs" style={{ color: 'var(--text-secondary)' }}>
              Find the right person for every need — sports, fitness, learning, travel, and work.
            </p>
            <div className="flex gap-2">
              {[FiTwitter, FiInstagram, FiLinkedin, FiYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                  style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm transition-colors hover:text-brand-500"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="card p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold mb-1">Stay in the loop</h4>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Get weekly updates on new partners and features.
            </p>
          </div>
          <form className="flex w-full md:w-auto gap-2" onSubmit={(e) => e.preventDefault()}>
            <div className="relative flex-1 md:w-64">
              <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2" size={15} style={{ color: 'var(--text-tertiary)' }} />
              <input type="email" placeholder="Enter your email" className="input-field pl-10" />
            </div>
            <button className="btn-primary shrink-0">
              Subscribe <FiArrowRight size={15} />
            </button>
          </form>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t text-sm"
          style={{ borderColor: 'var(--border)', color: 'var(--text-tertiary)' }}
        >
          <p>© {new Date().getFullYear()} PartnerHub. All rights reserved.</p>
          <p>Made with ❤️ for people who find people.</p>
        </div>
      </div>
    </footer>
  );
}
