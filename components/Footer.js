import {
  Facebook, Twitter, Instagram, Youtube, Linkedin,
  Mail, Phone, MapPin, Library, Shield, CreditCard,
  Headphones, Clock, Users, Building, Heart
} from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Library Layout', href: '/layout-view' },
    { name: 'Book Seat', href: '/book' },
    { name: 'My Bookings', href: '/profile' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Careers', href: '/careers' },
    { name: 'Blog', href: '/blog' },
  ]

  const supportLinks = [
    { name: 'Help Center', href: '/help' },
    { name: 'Contact Support', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Refund Policy', href: '/refund' },
  ]

  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad',
    'Chennai', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Chandigarh'
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Top Section */}
      <div className="bg-linear-to-r from-blue-900 to-purple-900 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Ready to Study Smarter?</h3>
              <p className="text-blue-200">Join 50,000+ students who trust StudyNest</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/register">
                <button className="px-6 py-3 bg-white text-blue-900 font-bold rounded-xl hover:bg-gray-100">
                  Get Started Free
                </button>
              </Link>
              <Link href="/contact">
                <button className="px-6 py-3 border-2 border-white text-white rounded-xl hover:bg-white/10">
                  Contact Sales
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Column 1: Brand & Social */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Library className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">StudyNest</h2>
                <p className="text-sm text-gray-400">Smart Library Booking</p>
              </div>
            </div>

            <p className="text-gray-400 mb-6 max-w-md">India&apos;s leading platform for booking library seats online. We connect students with premium study spaces across 10+ cities.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mb-8">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-400">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-pink-600">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-600">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-700">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

            {/* App Download */}
            <div className="bg-gray-800/50 p-4 rounded-xl">
              <p className="font-medium mb-3">Get the StudyNest App</p>
              <div className="flex gap-3">
                <button className="flex-1 px-4 py-2 bg-black rounded-lg flex items-center justify-center gap-2 hover:bg-gray-900">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="text-sm font-bold">App Store</div>
                  </div>
                </button>
                <button className="flex-1 px-4 py-2 bg-black rounded-lg flex items-center justify-center gap-2 hover:bg-gray-900">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.25-.84-.77-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm3.35-4.31c.62-.36 1.02-1.02 1.02-1.73 0-1.13-.92-2.05-2.05-2.05-.71 0-1.37.4-1.73 1.02l-2.83 4.9 2.83 2.83 4.9-2.83zM6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="text-sm font-bold">Google Play</div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <di>
            <h3 className=" text-lg font-bold mb-6 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Quick Links
            </h3>
            <ul className="space-y-0">
              {quickLinks.slice(0, 6).map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </di>

          {/* Column 3: Support */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Headphones className="w-5 h-5" />
              Support
            </h3>
            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Trust Badges */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                <Shield className="w-5 h-5 text-green-400" />
                <div>
                  <p className="text-sm font-medium">Secure Payments</p>
                  <p className="text-xs text-gray-400">SSL Encrypted</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                <CreditCard className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-sm font-medium">Easy Refunds</p>
                  <p className="text-xs text-gray-400">100% Money Back</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Contact & Cities */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Building className="w-5 h-5" />
              Contact & Cities
            </h3>

            {/* Contact Info */}
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-400 mt-0.5" />
                <div>
                  <p className="font-medium">Head Office</p>
                  <p className="text-sm text-gray-400">123 Knowledge Street, Mumbai</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-green-400 mt-0.5" />
                <div>
                  <p className="font-medium">Support</p>
                  <p className="text-sm text-gray-400">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-yellow-400 mt-0.5" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-sm text-gray-400">help@studynest.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <p className="font-medium">Hours</p>
                  <p className="text-sm text-gray-400">Mon-Sun: 8AM - 10PM</p>
                </div>
              </div>
            </div>

            {/* Cities */}
            <div>
              <p className="text-sm font-medium mb-2">Available in:</p>
              <div className="flex flex-wrap gap-2">
                {cities.slice(0, 5).map(city => (
                  <span key={city} className="px-2 py-1 bg-gray-800 text-xs rounded">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">
            © {currentYear} StudyNest Technologies Pvt. Ltd. All rights reserved.
          </div>

          <div className="flex items-center gap-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-gray-400 hover:text-white">
              Cookie Policy
            </Link>
            <Link href="/sitemap" className="text-gray-400 hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 pt-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <div className="text-center md:text-left">
              StudyNest is a registered trademark. All library names and logos are property of their respective owners.
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-3 h-3 text-red-500" />
              <span>Made with love for students across India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}