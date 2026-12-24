import { useEffect, useRef } from 'react';
import '../styles/footer.scss';
import { PROFILE } from '../data/index.jsx';
import { useLanguage } from '../i18n/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const yearRef = useRef(null);

  // The prerendered year is the build year; keep it current after a rollover
  useEffect(() => {
    yearRef.current.textContent = new Date().getFullYear();
  }, []);

  return (
    <footer className="footer footer--minimal">
      <div className="copyright-section">
        <div className="copyright">
          &copy;{' '}
          <span ref={yearRef} suppressHydrationWarning>
            {new Date().getFullYear()}
          </span>{' '}
          {PROFILE.name}. {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
