interface FooterProps {
  onOpenCart: () => void;
}

export function Footer({ onOpenCart }: FooterProps) {
  return (
    <footer className="w-full bg-[#1D1A16] px-6 pb-10 pt-20 text-[#FBF5EA] sm:px-10 sm:pt-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-12 border-b border-[#FBF5EA]/14 pb-16 lg:flex-row lg:items-start lg:justify-between">
          {/* Left Brand Block */}
          <div className="max-w-sm">
            <a
              href="#top"
              className="font-display text-4xl font-extrabold tracking-[-0.045em] text-[#FBF5EA]"
            >
              black fox
            </a>
            <p className="mt-4 text-lg font-medium leading-snug text-[#FBF5EA]/75">
              The perfect coffee, all day.
            </p>
            <button
              type="button"
              onClick={onOpenCart}
              className="mt-6 inline-flex h-11 cursor-pointer items-center whitespace-nowrap rounded-full border border-[#FBF5EA]/30 bg-transparent px-6 text-sm font-semibold text-[#FBF5EA] transition-colors duration-150 hover:bg-[#FBF5EA] hover:text-[#1D1A16]"
            >
              View your order
            </button>
          </div>

          {/* Right Link Columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-14">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.06em] text-[#FBF5EA]/50">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#FBF5EA]/85">
                <li>
                  <a href="#top" className="hover:text-[#FBF5EA] hover:underline underline-offset-4">
                    Featured
                  </a>
                </li>
                <li>
                  <a href="#why" className="hover:text-[#FBF5EA] hover:underline underline-offset-4">
                    Why Black Fox
                  </a>
                </li>
                <li>
                  <a href="#range" className="hover:text-[#FBF5EA] hover:underline underline-offset-4">
                    The menu
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#FBF5EA] hover:underline underline-offset-4">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.06em] text-[#FBF5EA]/50">
                Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#FBF5EA]/85">
                <li>
                  <a href="#range" className="hover:text-[#FBF5EA] hover:underline underline-offset-4">
                    Hot coffee
                  </a>
                </li>
                <li>
                  <a href="#range" className="hover:text-[#FBF5EA] hover:underline underline-offset-4">
                    Cold blends
                  </a>
                </li>
                <li>
                  <a href="#range" className="hover:text-[#FBF5EA] hover:underline underline-offset-4">
                    Desserts
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.06em] text-[#FBF5EA]/50">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#FBF5EA]/85">
                <li>
                  <a
                    href="#newsletter"
                    className="hover:text-[#FBF5EA] hover:underline underline-offset-4"
                  >
                    Newsletter
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#FBF5EA] hover:underline underline-offset-4"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#FBF5EA] hover:underline underline-offset-4"
                  >
                    TikTok
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-xs text-[#FBF5EA]/55 sm:flex-row sm:items-center">
          <p>© 2026 Black Fox. All rights reserved.</p>
          <p>Hot coffee · Cold blends · Baked desserts</p>
        </div>
      </div>
    </footer>
  );
}
