import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-char text-[#C6D8CC] py-14" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-10">
          <div>
            <Logo variant="dark" size="md" />
            <p className="mt-4 text-sm max-w-xs leading-relaxed">
              Friendly guidance for college leavers figuring out what comes next.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-12 text-sm">
            <div>
              <p className="font-medium text-cream mb-3">Explore</p>
              <ul className="space-y-2">
                <li>
                  <a href="#how-it-works" className="hover:text-cream transition-colors">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#support" className="hover:text-cream transition-colors">
                    What we do
                  </a>
                </li>
                <li>
                  <a href="#stories" className="hover:text-cream transition-colors">
                    Stories
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-cream transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-medium text-cream mb-3">Get in touch</p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="mailto:sageconsultuk@gmail.com"
                    className="hover:text-cream transition-colors"
                  >
                    sageconsultuk@gmail.com
                  </a>
                </li>
                <li>
                  <a href="#book" className="hover:text-cream transition-colors">
                    Book a free call
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#8FA898]">
          <p>© {new Date().getFullYear()} Sage Education Consultancy. All rights reserved.</p>
          <p>Made for UK college leavers · Privacy-first</p>
        </div>
      </div>
    </footer>
  );
}
