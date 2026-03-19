import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { BackToTop } from './BackToTop';
import { LegalModal } from './LegalModal';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const [legalModal, setLegalModal] = useState<{ isOpen: boolean; title: string; content: string }>({
    isOpen: false,
    title: '',
    content: '',
  });

  const openLegalModal = (type: 'privacy' | 'terms') => {
    const content = type === 'privacy' 
      ? "Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you use our website and services.\n\nWe collect information you provide directly to us, such as when you fill out a contact form or subscribe to our newsletter. This may include your name, email address, and phone number.\n\nWe use this information to provide and improve our services, communicate with you, and send you marketing materials if you've opted in.\n\nWe do not sell your personal information to third parties. We may share your information with service providers who help us operate our business, subject to confidentiality agreements."
      : "By using our website and services, you agree to comply with and be bound by the following terms and conditions of use.\n\nThe content of the pages of this website is for your general information and use only. It is subject to change without notice.\n\nYour use of any information or materials on this website is entirely at your own risk, for which we shall not be liable.\n\nThis website contains material which is owned by or licensed to us. This material includes, but is not limited to, the design, layout, look, appearance, and graphics. Reproduction is prohibited other than in accordance with the copyright notice.";
    
    setLegalModal({
      isOpen: true,
      title: type === 'privacy' ? 'Privacy Policy' : 'Terms of Service',
      content,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer onOpenLegal={openLegalModal} />
      <BackToTop />
      <LegalModal
        isOpen={legalModal.isOpen}
        onClose={() => setLegalModal({ ...legalModal, isOpen: false })}
        title={legalModal.title}
        content={legalModal.content}
      />
    </div>
  );
};
