import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';
import { Link, useLocation, useNavigate } from 'react-router';

interface NavLink {
  label: string;
  href: string;
}

interface HeaderProps {
  logoText?: string;
  navLinks?: NavLink[];
  onFreeTrial?: () => void;
  onSignUp?: () => void;
}

const defaultNavLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Events', href: '/events' },
  { label: 'Courses', href: '/courses' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact Us', href: '/contact' }
];

export function Header({ 
  logoText = 'DAS Training', 
  navLinks = defaultNavLinks,
  onFreeTrial,
  onSignUp
}: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  
  const handleFreeTrial = () => {
    if (onFreeTrial) {
      onFreeTrial();
    } else {
      navigate('/contact');
    }
  };
  
  const handleSignUp = () => {
    if (onSignUp) {
      onSignUp();
    } else {
      navigate('/apply');
    }
  };
  
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="flex items-center justify-between gap-4 py-4 md:py-[18px]">
          {/* Logo */}
          <Link to="/" className="flex flex-col">
            <div className="flex items-baseline gap-1">
              <span 
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-none tracking-tight"
                style={{ 
                  fontFamily: 'Poppins, sans-serif', 
                  color: '#FF8C42',
                  textShadow: '0 2px 4px rgba(255, 140, 66, 0.15)'
                }}
              >
                D
              </span>
              <span 
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-none tracking-tight"
                style={{ 
                  fontFamily: 'Poppins, sans-serif', 
                  color: '#003087',
                  textShadow: '0 2px 4px rgba(0, 48, 135, 0.15)'
                }}
              >
                A
              </span>
              <span 
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-none tracking-tight"
                style={{ 
                  fontFamily: 'Poppins, sans-serif', 
                  color: '#00A651',
                  textShadow: '0 2px 4px rgba(0, 166, 81, 0.15)'
                }}
              >
                S
              </span>
            </div>
            <div 
              className="mt-1 hidden md:block"
              style={{ 
                fontFamily: 'Rubik, sans-serif',
                fontSize: '10px',
                color: '#0c121c',
                letterSpacing: '1.5px',
                fontWeight: '500',
                opacity: '0.7',
                textTransform: 'uppercase'
              }}
            >
              Sterile Processing Training Centre
            </div>
          </Link>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navLinks.map((link, index) => {
              const isActive = location.pathname === link.href;
              return (
                <Link 
                  key={index}
                  to={link.href} 
                  className="transition-colors hover:text-[#003087]"
                  style={{ 
                    fontSize: '15px', 
                    letterSpacing: '0.5px', 
                    lineHeight: '27px',
                    color: isActive ? '#003087' : '#0c121c',
                    fontWeight: isActive ? '600' : '400'
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-2 md:gap-3">
            <PrimaryButton onClick={handleFreeTrial} className="hidden md:block">
              Send Free Trial
            </PrimaryButton>
            <SecondaryButton onClick={handleSignUp}>
              Sign Up
            </SecondaryButton>
          </div>
        </div>
      </div>
    </header>
  );
}