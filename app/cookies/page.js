import { Cookie, Settings, Shield, Trash2 } from 'lucide-react'
import Link from 'next/link'

export default function CookiesPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
            <div className="mb-8 sm:mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-amber-100 rounded-xl">
                        <Cookie className="w-8 h-8 text-amber-600" />
                    </div>
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Cookies Policy</h1>
                        <p className="text-gray-600 mt-2">How we use cookies to improve your experience</p>
                    </div>
                </div>
                <p className="text-lg text-gray-700">
                    Cookies help us provide a better experience. This policy explains what cookies are, how we use them, and how you can manage them.
                </p>
            </div>

            {/* Quick Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-white p-4 rounded-xl border text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Cookie className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-1">What Are Cookies?</h3>
                    <p className="text-sm text-gray-600">Small text files stored on your device</p>
                </div>
                <div className="bg-white p-4 rounded-xl border text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Shield className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-1">Safe & Secure</h3>
                    <p className="text-sm text-gray-600">No personal data stored in cookies</p>
                </div>
                <div className="bg-white p-4 rounded-xl border text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Settings className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-1">Manage Easily</h3>
                    <p className="text-sm text-gray-600">Control cookies in your browser</p>
                </div>
                <div className="bg-white p-4 rounded-xl border text-center">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Trash2 className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="font-semibold mb-1">Delete Anytime</h3>
                    <p className="text-sm text-gray-600">Clear cookies from browser settings</p>
                </div>
            </div>

            <div className="prose prose-lg max-w-none space-y-8">
                <section>
                    <h2 className="text-2xl font-bold mb-4 text-gray-900">Types of Cookies We Use</h2>
                    <div className="space-y-6">
                        <div className="bg-white p-5 rounded-xl border">
                            <h3 className="font-semibold mb-3 text-lg flex items-center gap-2">
                                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                Essential Cookies
                            </h3>
                            <p className="text-gray-700 mb-3">Required for basic functionality</p>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Keep you logged in during your session</li>
                                <li>• Remember your seat selection during booking</li>
                                <li>• Ensure secure payment processing</li>
                                <li>• <strong>Cannot be disabled</strong> - site won't work without them</li>
                            </ul>
                        </div>

                        <div className="bg-white p-5 rounded-xl border">
                            <h3 className="font-semibold mb-3 text-lg flex items-center gap-2">
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                Functional Cookies
                            </h3>
                            <p className="text-gray-700 mb-3">Improve your experience</p>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Remember your language preference</li>
                                <li>• Save your favorite library zones</li>
                                <li>• Remember booking time preferences</li>
                                <li>• Store UI theme (light/dark mode)</li>
                            </ul>
                        </div>

                        <div className="bg-white p-5 rounded-xl border">
                            <h3 className="font-semibold mb-3 text-lg flex items-center gap-2">
                                <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                                Analytics Cookies
                            </h3>
                            <p className="text-gray-700 mb-3">Help us improve our service</p>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Understand how users navigate our site</li>
                                <li>• Identify popular seats and time slots</li>
                                <li>• Measure feature usage</li>
                                <li>• All data is anonymized</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-gray-900">How to Manage Cookies</h2>
                    <div className="space-y-6">
                        <div className="bg-gray-50 p-5 rounded-xl">
                            <h3 className="font-semibold mb-3">Browser Settings</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                <div>
                                    <h4 className="font-medium mb-2">Google Chrome</h4>
                                    <p className="text-gray-600">Settings → Privacy and Security → Cookies</p>
                                </div>
                                <div>
                                    <h4 className="font-medium mb-2">Mozilla Firefox</h4>
                                    <p className="text-gray-600">Options → Privacy & Security → Cookies</p>
                                </div>
                                <div>
                                    <h4 className="font-medium mb-2">Safari</h4>
                                    <p className="text-gray-600">Preferences → Privacy → Cookies</p>
                                </div>
                                <div>
                                    <h4 className="font-medium mb-2">Microsoft Edge</h4>
                                    <p className="text-gray-600">Settings → Cookies and Site Permissions</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-blue-50 p-5 rounded-xl">
                            <h3 className="font-semibold mb-3">Cookie Preferences on StudyNest</h3>
                            <p className="text-gray-700 mb-4">You can manage your preferences here:</p>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                                    <div>
                                        <p className="font-medium">Essential Cookies</p>
                                        <p className="text-sm text-gray-600">Required for basic functionality</p>
                                    </div>
                                    <div className="px-3 py-1 bg-gray-100 rounded text-sm">Always On</div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                                    <div>
                                        <p className="font-medium">Functional Cookies</p>
                                        <p className="text-sm text-gray-600">Remember preferences</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" defaultChecked />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                    </label>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                                    <div>
                                        <p className="font-medium">Analytics Cookies</p>
                                        <p className="text-sm text-gray-600">Help us improve</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" defaultChecked />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-gray-900">Third-Party Cookies</h2>
                    <div className="text-gray-700 space-y-4">
                        <p>We use these third-party services that may set cookies:</p>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                                <div>
                                    <strong>Google Analytics:</strong> Website usage analytics (anonymized)
                                </div>
                            </li>
                            <li className="flex items-start">
                                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                                <div>
                                    <strong>Razorpay:</strong> Payment processing (secure transaction cookies)
                                </div>
                            </li>
                            <li className="flex items-start">
                                <div className="w-2 h-2 bg-purple-500 rounded-full mt=2 mr-3"></div>
                                <div>
                                    <strong>Cloudflare:</strong> Security and performance optimization
                                </div>
                            </li>
                        </ul>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-gray-900">Cookie Duration</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="border p-3 text-left">Cookie Type</th>
                                    <th className="border p-3 text-left">Purpose</th>
                                    <th className="border p-3 text-left">Duration</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border p-3">Session Cookie</td>
                                    <td className="border p-3">Keep you logged in</td>
                                    <td className="border p-3">Until browser closes</td>
                                </tr>
                                <tr className="bg-gray-50">
                                    <td className="border p-3">Preference Cookie</td>
                                    <td className="border p-3">Remember settings</td>
                                    <td className="border p-3">30 days</td>
                                </tr>
                                <tr>
                                    <td className="border p-3">Analytics Cookie</td>
                                    <td className="border p-3">Track usage</td>
                                    <td className="border p-3">2 years</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>

            <div className="mt-12 pt-8 border-t">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-sm">
                        Last updated: March 15, 2024
                    </p>
                    <div className="flex gap-4">
                        <Link href="/privacy" className="text-blue-600 hover:text-blue-800 text-sm">
                            Privacy Policy →
                        </Link>
                        <Link href="/terms" className="text-blue-600 hover:text-blue-800 text-sm">
                            Terms of Service →
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}