const Footer = () => {
  return (
    <footer className="footer p-10 bg-neutral text-neutral-content">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <p>&copy; 2025 MediScan AI. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-primary">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-primary">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
