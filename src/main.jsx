
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import './styles.css';

const fashionImages = [
  {
    src: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85',
    alt: 'Fashion editorial model'
  },
  {
    src: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85',
    alt: 'Fashion campaign photography'
  },
  {
    src: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85',
    alt: 'Fashion collection'
  }
];

// HEADER
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <a
        href="/"
        className="brand-mark"
        onClick={closeMenu}
      >
        CULTRE<span>BOAT</span>
      </a>

      <div className="header-symbols" aria-hidden="true">
        <span>⚓</span>
        <span>◎</span>
        <span>♜</span>
      </div>

      <button
        type="button"
        className="menu-button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {menuOpen && (
        <nav
          className="mobile-navigation"
          id="main-navigation"
        >
          <a href="/" onClick={closeMenu}>Home</a>
          <a href="/design" onClick={closeMenu}>Design</a>
          <a href="/pr" onClick={closeMenu}>PR</a>
          <a href="/#about" onClick={closeMenu}>About</a>
          <a
            href="mailto:hello@cultreboat.com"
            onClick={closeMenu}
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}

// FOOTER
function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <h2>CULTRE<span>BOAT</span></h2>

        <p>
          Everybody loves a good story.
          <br />
          We love to build them.
        </p>
      </div>

      <div className="footer-bottom">
        <p>© 2026 CULTRE BOAT. ALL RIGHTS RESERVED.</p>

        <div className="footer-links">
          <a href="/">HOME</a>
          <a href="/design">DESIGN</a>
          <a href="/pr">PR</a>
          <a href="mailto:hello@cultreboat.com">CONTACT</a>
        </div>
      </div>
    </footer>
  );
}

// HOMEPAGE
function Home() {
  return (
    <>
      <Header />

      <main className="home-page">
        <section className="fashion-collage">
          <div className="collage-image image-left">
            <img src={fashionImages[0].src} alt={fashionImages[0].alt} />
          </div>

          <div className="collage-image image-right">
            <img src={fashionImages[1].src} alt={fashionImages[1].alt} />
          </div>

          <div className="collage-image image-bottom">
            <img src={fashionImages[2].src} alt={fashionImages[2].alt} />
          </div>

          <h1 className="collage-title">DESIGN</h1>
        </section>

        <section className="home-intro" id="about">
          <p className="small-label">INDEPENDENT CREATIVE STUDIO</p>

          <h2>
            Everybody loves a good story.
            <br />
            <em>We love to build them.</em>
          </h2>

          <p>
            We bring marketing, communications and design together
            to help brands tell stories people want to be part of.
          </p>

          <a href="/design" className="explore-link">
            EXPLORE OUR WORK <ArrowUpRight size={18} />
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}

// DESIGN PAGE
function DesignPage() {
  return (
    <>
      <Header />

      <main className="design-page">
        <section className="design-hero">
          <div className="design-heading">
            <p>CREATIVE DIRECTION</p>
            <h1>DESIGN</h1>
            <span>Brand Identity</span>
            <span>Visual Storytelling</span>
          </div>

          <img
            src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1100&q=85"
            alt="Creative design exhibition"
          />
        </section>

        <section className="design-gallery">
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85"
            alt="Fashion campaign"
          />

          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85"
            alt="Fashion styling"
          />

          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85"
            alt="Fashion editorial"
          />
        </section>

        <section className="design-description">
          <h2>
            Ideas into <em>identity.</em>
          </h2>

          <p>
            We create visual identities and creative experiences
            that help brands express who they are.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

// PR PAGE
function PRPage() {
  return (
    <>
      <Header />

      <main className="pr-page">
        <section className="pr-hero">
          <div className="pr-heading">
            <p>DECODING IMPACT</p>
            <h1>PR</h1>
            <span>Editorial Calendar</span>
            <span>Collaborations</span>
          </div>

          <img
            src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1100&q=85"
            alt="Creative campaign event"
          />
        </section>

        <section className="pr-gallery">
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85"
            alt="Fashion editorial campaign"
          />

          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85"
            alt="Fashion collaboration"
          />

          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85"
            alt="Fashion brand story"
          />
        </section>

        <section className="pr-footer">
          <h2>
            Stories that
            <br />
            <em>make an impact.</em>
          </h2>

          <a href="mailto:hello@cultreboat.com">
            LET'S COLLABORATE ↗
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}

// PAGE ROUTING
function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';

  if (path === '/pr') {
    return <PRPage />;
  }

  if (path === '/design') {
    return <DesignPage />;
  }

  return <Home />;
}

// RENDER APP
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
