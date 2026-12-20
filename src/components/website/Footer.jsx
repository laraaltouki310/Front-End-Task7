const Footer = () => {
  return (
    <footer className="bg-[#1E1E1E] text-gray-400 py-12 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
        <div>
          <div className="text-white font-bold text-lg mb-2">circle</div>
          <p className="text-gray-500">Made with lots of ♥ in San Francisco</p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Products</h4>
          <ul className="space-y-1.5">
            <li>Delta</li>
            <li>Sigma</li>
            <li>Zeta</li>
            <li>Alpha</li>
            <li>Quiz Maker</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Resources</h4>
          <ul className="space-y-1.5">
            <li>Help</li>
            <li>Training Videos</li>
            <li>Webinars</li>
            <li>Request a Demo</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Company</h4>
          <ul className="space-y-1.5">
            <li>About Us</li>
            <li>Careers</li>
            <li>Team</li>
            <li>Contact Us</li>
          </ul>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-10 pt-6 border-t border-white/10 text-[11px] flex flex-col sm:flex-row items-center justify-between gap-4">
        <span>Copyright 2026 Circle. All rights reserved.</span>

        <div className="flex items-center gap-3">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-6 h-6 rounded-full bg-white text-[#1E1E1E] font-bold text-[10px] flex items-center justify-center hover:bg-gray-200 transition"
          >
            in
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-6 h-6 rounded-full bg-white text-[#1E1E1E] flex items-center justify-center hover:bg-gray-200 transition"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
        </div>

        <div className="flex items-center gap-2 text-gray-500">
          <a href="#privacy" className="hover:text-gray-300">
            Privacy Policy
          </a>
          <span>|</span>
          <a href="#security" className="hover:text-gray-300">
            Data &amp; Security
          </a>
          <span>|</span>
          <a href="#terms" className="hover:text-gray-300">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;