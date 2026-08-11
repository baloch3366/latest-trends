import Link from "next/link";
import { Mail, Phone, ArrowRight } from "lucide-react";
import { FaXTwitter, FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa6";

const shopLinks = [
  { label: "All Products", href: "/products" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "Offers", href: "/deals" },
];

const categoryLinks = [
  { label: "T-Shirts", href: "/category/t-shirts" },
  { label: "Jeans", href: "/category/jeans" },
  { label: "Shoes", href: "/category/shoes" },
  { label: "Watches", href: "/category/watches" },
];

export default function Footer() {
  return (
    <footer className="bg-linear-to-br from-gray-50 via-white to-indigo-50/30 border-t border-gray-100">
      <div className="container mx-auto px-4 py-14 md:py-16">

        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-extrabold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              TrendStore
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Premium fashion, sneakers, watches, and accessories designed for the modern lifestyle.
            </p>
            <div className="mt-6 flex flex-col space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-indigo-500" />
                <span>support@trendstore.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-indigo-500" />
                <span>(555) 123-4567</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-600">Shop</h3>
            <ul className="mt-5 space-y-3">
              {shopLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group flex items-center gap-1 text-gray-600 hover:text-indigo-600 transition"
                  >
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-600">Categories</h3>
            <ul className="mt-5 space-y-3">
              {categoryLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-gray-600 hover:text-indigo-600 transition hover:pl-1"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-600">Stay Updated</h3>
            <p className="mt-4 text-sm text-gray-600">
              Subscribe to get special offers and latest drops.
            </p>
            <div className="mt-4 flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 rounded-l-md border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <button className="rounded-r-md bg-linear-to-r from-indigo-600 to-purple-600 px-4 py-2 text-sm font-medium text-white hover:from-indigo-700 hover:to-purple-700 transition">
                Subscribe
              </button>
            </div>
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-800">Follow us</h4>
              <div className="mt-3 flex gap-4">
                <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-indigo-600 transition">
                  <FaXTwitter size={20} />
                </Link>
                <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-indigo-600 transition">
                  <FaInstagram size={20} />
                </Link>
                <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-indigo-600 transition">
                  <FaFacebook size={20} />
                </Link>
                <Link href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-indigo-600 transition">
                  <FaYoutube size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-gray-200" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p>© {new Date().getFullYear()} TrendStore. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-indigo-600 transition">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-indigo-600 transition">Terms of Service</Link>
            <Link href="/support" className="hover:text-indigo-600 transition">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}