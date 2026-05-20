const { useState } = React;

function App() {
  const [modalCfg,   setModalCfg]   = useState(null); // null = closed; {} = open with defaults
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const openModal = (cfg) => {
    setModalCfg(cfg instanceof Event || !cfg || typeof cfg !== 'object' ? {} : cfg);
  };
  const closeModal  = () => setModalCfg(null);
  const openPrivacy = () => setPrivacyOpen(true);
  const closePrivacy = () => setPrivacyOpen(false);

  return (
    <>
      <Header onCTA={openModal} />

      <main>
        <Hero onCTA={openModal} />
        <IntroBlock />
        <ResultsBlock onCTA={openModal} />
        <BeforeAfterBlock />
        <ProcessBlock />
        <ProductsBlock onCTA={openModal} />
        <FAQBlock />
        <ContactBlock onCTA={openModal} />
        <PartnersBlock onCTA={openModal} />
      </main>

      <Footer onCTA={openModal} onPrivacy={openPrivacy} />

      {/* Consultation modal */}
      <Modal open={modalCfg !== null} onClose={closeModal}>
        <ContactForm
          title={modalCfg?.title}
          subtitle={modalCfg?.subtitle}
        />
      </Modal>

      {/* Privacy policy modal */}
      <PrivacyModal open={privacyOpen} onClose={closePrivacy} />

      <ScrollToTopBtn />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
