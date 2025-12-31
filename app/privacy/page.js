import { Shield, Lock, Eye, Database } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <div className="mb-8 sm:mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-blue-100 rounded-xl">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Privacy Policy</h1>
            <p className="text-gray-600 mt-2">Last updated: March 15, 2024</p>
          </div>
        </div>
        <p className="text-lg text-gray-700">
          Your privacy is important to us. This policy explains how StudyNest collects, uses, and protects your information.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <Lock className="w-10 h-10 text-green-600 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Data Protection</h3>
          <p className="text-gray-600 text-sm">All data is encrypted using 256-bit SSL encryption</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <Eye className="w-10 h-10 text-blue-600 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Transparency</h3>
          <p className="text-gray-600 text-sm">We clearly state what data we collect and why</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <Database className="w-10 h-10 text-purple-600 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Your Control</h3>
          <p className="text-gray-600 text-sm">You can delete your data anytime from settings</p>
        </div>
      </div>

      <div className="prose prose-lg max-w-none space-y-8">
        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Information We Collect</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
              <span><strong>Personal Information:</strong> Name, email, phone number when you register</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
              <span><strong>Booking Data:</strong> Seat preferences, time slots, payment information</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
              <span><strong>Usage Data:</strong> How you interact with our platform (for improvements)</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
              <span><strong>Device Information:</strong> Browser type, IP address (for security)</span>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">How We Use Your Information</h2>
          <div className="space-y-4 text-gray-700">
            <p>We use your information to:</p>
            <ul className="space-y-2">
              <li>• Process your seat bookings and payments</li>
              <li>• Send booking confirmations and reminders</li>
              <li>• Improve our services and user experience</li>
              <li>• Respond to your inquiries and provide support</li>
              <li>• Send important updates about our service</li>
              <li>• Ensure the security of your account</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Data Sharing & Security</h2>
          <div className="space-y-4 text-gray-700">
            <p>We <strong>do not sell</strong> your personal information to third parties. We only share data with:</p>
            <ul className="space-y-2">
              <li>• Payment processors (Razorpay) to handle transactions</li>
              <li>• SMS/Email service providers for notifications</li>
              <li>• Law enforcement when required by law</li>
            </ul>
            <p>All data is stored on secure servers with regular backups and encryption.</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Your Rights</h2>
          <div className="space-y-3 text-gray-700">
            <p>You have the right to:</p>
            <ul className="space-y-2">
              <li>• Access your personal data</li>
              <li>• Correct inaccurate data</li>
              <li>• Request deletion of your data</li>
              <li>• Opt-out of marketing communications</li>
              <li>• Download your data in portable format</li>
            </ul>
            <p>To exercise these rights, contact us at <strong>privacy@studynest.com</strong></p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Contact Us</h2>
          <div className="text-gray-700">
            <p>If you have any questions about this Privacy Policy, please contact:</p>
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p><strong>StudyNest Privacy Team</strong></p>
              <p>Email: privacy@studynest.com</p>
              <p>Phone: +91 98765 43210</p>
              <p>Address: 123 Knowledge Street, Learning City</p>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            This policy is effective from March 15, 2024
          </p>
          <div className="flex gap-4">
            <Link href="/terms" className="text-blue-600 hover:text-blue-800 text-sm">
              Terms of Service →
            </Link>
            <Link href="/cookies" className="text-blue-600 hover:text-blue-800 text-sm">
              Cookies Policy →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}