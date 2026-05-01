import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-dark text-white mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <span className="font-display text-3xl font-bold">
              منووا<span className="text-primary-400">.</span>
            </span>
            <p className="mt-4 text-sm text-gray-400 leading-relaxed">
              Premium quality unstitched fabric for the discerning Pakistani man.
            </p>
            <div className="flex gap-3 mt-6">
              {['facebook', 'instagram', 'twitter'].map((s) => (
                <a key={s} href="#" className="w-9 h-9 border border-gray-600 flex items-center justify-center hover:border-primary-400 hover:text-primary-400 transition-colors text-xs uppercase">
                  {s[0].toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs font-700 tracking-widest uppercase text-gray-400 mb-5">Collections</h4>
            <ul className="space-y-3">
              {[
                ['New In', '/collections/new-in'],
                ["Summer Collection'25", '/collections/summer-collection-25'],
                ['Premium Light', '/collections/premium-light'],
                ['Bonanza Satrangi', '/collections/bonanza-satrangi'],
                ['Wash & Wear', '/collections/wash-wear'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-300 hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs font-700 tracking-widest uppercase text-gray-400 mb-5">Help</h4>
            <ul className="space-y-3">
              {[
                ['Track Order', '/account/orders'],
                ['Returns & Exchanges', '/returns'],
                ['Size Guide', '/size-guide'],
                ['Contact Us', '/contact'],
                ['FAQs', '/faqs'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-300 hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-700 tracking-widest uppercase text-gray-400 mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>📧 support@mannova.pk</li>
              <li>📞 +92 300 000 0000</li>
              <li>🏠 Pakistan</li>
              <li className="pt-2">
                <span className="text-xs text-primary-400 tracking-wider uppercase">Free Delivery Nationwide</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">© {new Date().getFullYear()} Mannova. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
