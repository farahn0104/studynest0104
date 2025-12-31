import { FileText, AlertCircle, CheckCircle, Clock, Ban } from 'lucide-react'
import Link from 'next/link'

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <div className="mb-8 sm:mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-green-100 rounded-xl">
            <FileText className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Terms of Service</h1>
            <p className="text-gray-600 mt-2">Last updated: March 15, 2024</p>
          </div>
        </div>
        <p className="text-lg text-gray-700">
          By using StudyNest, you agree to these terms. Please read them carefully.
        </p>
      </div>

      {/* Important Notice */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
        <div className="flex gap-3">
          <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Notice</h3>
            <p className="text-yellow-700">
              By creating an account or using our services, you agree to be bound by these Terms of Service.
              If you do not agree, please do not use our services.
            </p>
          </div>
        </div>
      </div>

      <div className="prose prose-lg max-w-none space-y-10">
        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">1. Account Registration</h2>
          <div className="space-y-4 text-gray-700">
            <p>To use StudyNest services, you must:</p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Be at least 16 years old (or have parental consent)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Provide accurate and complete information</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Maintain the security of your account credentials</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Not create multiple accounts for the same person</span>
              </li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">2. Booking & Cancellation</h2>
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-xl border">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                Booking Rules
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Maximum booking duration: 12 hours per day</li>
                <li>• Bookings can be made up to 7 days in advance</li>
                <li>• Same-day booking is available until 8 PM</li>
                <li>• No-show after 30 minutes results in cancellation</li>
              </ul>
            </div>

            <div className="bg-white p-5 rounded-xl border">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                Cancellation Policy
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Free cancellation up to 2 hours before booking time</li>
                <li>• 50% refund for cancellation within 2 hours</li>
                <li>• No refund for no-shows or late arrivals</li>
                <li>• Refunds processed within 5-7 business days</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">3. Prohibited Activities</h2>
          <div className="space-y-4 text-gray-700">
            <p>You agree not to:</p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Ban className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Use someone else's account or share your account</span>
              </li>
              <li className="flex items-start">
                <Ban className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Disrupt the library environment (noise, disturbance)</span>
              </li>
              <li className="flex items-start">
                <Ban className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Damage library property or equipment</span>
              </li>
              <li className="flex items-start">
                <Ban className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Use automated scripts to book seats</span>
              </li>
              <li className="flex items-start">
                <Ban className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Harass other library users or staff</span>
              </li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">4. Payment Terms</h2>
          <div className="space-y-4 text-gray-700">
            <ul className="space-y-3">
              <li>• All prices are in Indian Rupees (₹)</li>
              <li>• Payment must be completed to confirm booking</li>
              <li>• We accept UPI, credit/debit cards, and net banking</li>
              <li>• Receipt will be provided after payment</li>
              <li>• For payment disputes, contact support within 24 hours</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">5. Limitation of Liability</h2>
          <div className="space-y-4 text-gray-700">
            <p>StudyNest is not liable for:</p>
            <ul className="space-y-2">
              <li>• Loss or theft of personal belongings in the library</li>
              <li>• Internet connectivity issues at the library</li>
              <li>• Power outages or facility maintenance</li>
              <li>• Personal injuries (except due to our negligence)</li>
              <li>• Changes in library hours or closures</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">6. Changes to Terms</h2>
          <div className="text-gray-700">
            <p>We may update these terms periodically. We will notify users of significant changes via email or in-app notification. Continued use of our services after changes constitutes acceptance of the new terms.</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">7. Governing Law</h2>
          <div className="text-gray-700">
            <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Delhi.</p>
          </div>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <p className="text-gray-600 text-sm">
              By using StudyNest, you acknowledge that you have read and understood these terms.
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-blue-600 hover:text-blue-800 text-sm">
              Privacy Policy →
            </Link>
            <Link href="/contact" className="text-blue-600 hover:text-blue-800 text-sm">
              Contact Support →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}