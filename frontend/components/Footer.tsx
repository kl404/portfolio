import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center mb-4">
              <h2 className="text-xl font-playfair font-bold text-gray-900">
                The Stylist Coder
              </h2>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed max-w-md">
              ？？？
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">导航</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                >
                  首页
                </Link>
              </li>
              <li>
                <Link
                  href="/journal"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                >
                  潮流日志
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                >
                  作品集
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">联系</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:hello@stylistcoder.com"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © {currentYear} The Stylist Coder. All rights reserved.
            </p>
            <p className="text-gray-600 text-sm mt-2 md:mt-0">
              Built with ❤️ and code
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
