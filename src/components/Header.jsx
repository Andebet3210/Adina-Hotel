import { useRoomContext } from '../context/RoomContext';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LogoWhite } from '../assets'; // SVG Logo
import { LogoDark } from '../assets'; // SVG Logo

const Header = () => {
  const { resetRoomFilterData } = useRoomContext();

  const [header, setHeader] = useState(false);

  useEffect(() => {
    window.addEventListener('scroll', () =>
      window.scrollY > 50 ? setHeader(true) : setHeader(false)
    );
  });

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms', path: '/#rooms' },
    { name: 'Restaurant', path: '/#restaurant' },
    { name: 'Spa', path: '/#spa' },
    { name: 'Contact', path: '/#contact' },
  ];

  const handleNavClick = (link) => {
    if (link.name === 'Home') {
      resetRoomFilterData();
      // Scroll to top for home
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (link.name === 'Rooms') {
      resetRoomFilterData();
      // Scroll to rooms section
      const element = document.getElementById('rooms');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (link.path.includes('#')) {
      // Smooth scroll to section
      const sectionId = link.path.split('#')[1];
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed z-50 w-full transition-all duration-300 
      ${header ? 'bg-white py-6 shadow-lg' : 'bg-transparent py-8'}`}
    >
      <div className="container mx-auto flex flex-col lg:flex-row items-center lg:justify-between gap-y-6 lg:gap-y-0">
        {/* Logo */}
        <Link to="/" onClick={resetRoomFilterData}>
          {header ? (
            <img className="w-[160px]" src={LogoDark} alt="Logo Dark" />
          ) : (
            <img className="w-[160px]" src={LogoWhite} alt="Logo White" />
          )}
        </Link>

        {/* Nav */}
        <nav
          className={`${header ? 'text-primary' : 'text-white'}
        flex gap-x-4 lg:gap-x-8 font-tertiary tracking-[3px] text-[15px] items-center uppercase`}
        >
          {navLinks.map((link) => (
            <button
              onClick={() => handleNavClick(link)}
              className="transition hover:text-accent"
              key={link.name}
            >
              {link.name}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
