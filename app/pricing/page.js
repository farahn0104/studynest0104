'use client'

import { useState } from 'react'
import { 
  Check, X, Star, Zap, Users, Shield, 
  Clock, BatteryCharging, Globe, Award,
  TrendingUp, Calendar 
} from 'lucide-react'

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState('monthly') // 'monthly' or 'yearly'
  const [selectedPlan, setSelectedPlan] = useState('premium')

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: { monthly: 299, yearly: 2999 },
      description: 'Perfect for occasional studiers',
      features: [
        { included: true, text: '10 hours per month' },
        { included: true, text: 'General zone access' },
        { included: true, text: 'Basic amenities' },
        { included: false, text: 'Premium zones' },
        { included: false, text: 'Priority booking' },
        { included: false, text: 'Unlimited hours' },
      ],
      popular: false,
      color: 'blue'
    },
    {
      id: 'premium',
      name: 'Premium',
      price: { monthly: 799, yearly: 7999 },
      description: 'Best value for regular studiers',
      features: [
        { included: true, text: '50 hours per month' },
        { included: true, text: 'All zones access' },
        { included: true, text: 'Premium amenities' },
        { included: true, text: 'Priority booking' },
        { included: true, text: 'Group booking (up to 4)' },
        { included: false, text: 'Unlimited hours' },
      ],
      popular: true,
      color: 'purple'
    },
    {
      id: 'unlimited',
      name: 'Unlimited',
      price: { monthly: 1499, yearly: 14999 },
      description: 'For serious students & professionals',
      features: [
        { included: true, text: 'Unlimited hours' },
        { included: true, text: 'All zones access' },
        { included: true, text: 'All premium amenities' },
        { included: true, text: 'Highest priority booking' },
        { included: true, text: 'Group booking (up to 6)' },
        { included: true, text: 'Personal locker access' },
      ],
      popular: false,
      color: 'green'
    },
  ]

  const addons = [
    { name: 'Extra Hours', price: 50, unit: 'per hour', desc: 'Additional hours beyond plan limit' },
    { name: 'Group Booking', price: 200, unit: 'per group', desc: 'Book for study groups (4-6 people)' },
    { name: 'Locker Access', price: 300, unit: 'per month', desc: 'Secure personal locker' },
    { name: 'Printing Credit', price: 100, unit: 'per 100 pages', desc: 'Black & white printing' },
  ]

  const amenities = [
    { icon: <BatteryCharging />, name: 'Charging Ports', included: ['premium', 'unlimited'] },
    { icon: <Zap />, name: 'AC Areas', included: ['premium', 'unlimited'] },
    { icon: <Shield />, name: '24/7 Security', included: ['basic', 'premium', 'unlimited'] },
    { icon: <Globe />, name: 'High-speed WiFi', included: ['basic', 'premium', 'unlimited'] },
    { icon: <Users />, name: 'Group Study Rooms', included: ['premium', 'unlimited'] },
    { icon: <Award />, name: 'Premium Seating', included: ['premium', 'unlimited'] },
    { icon: <Clock />, name: 'Extended Hours', included: ['unlimited'] },
    { icon: <Star />, name: 'Personal Assistant', included: ['unlimited'] },
  ]

  const calculateSavings = (plan) => {
    const yearlyTotal = plan.price.yearly
    const monthlyTotal = plan.price.monthly * 12
    return Math.round(((monthlyTotal - yearlyTotal) / monthlyTotal) * 100)
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Choose the perfect plan for your study needs. No hidden fees, no surprises.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Billing Toggle */}
        <div className="max-w-md mx-auto mb-12">
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`font-medium ${billingCycle === 'monthly' ? 'text-blue-600' : 'text-gray-500'}`}>
              Monthly Billing
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-14 h-8 bg-gray-300 rounded-full p-1 transition"
            >
              <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition ${billingCycle === 'yearly' ? 'translate-x-6' : ''}`}></div>
            </button>
            <div className="flex items-center gap-2">
              <span className={`font-medium ${billingCycle === 'yearly' ? 'text-blue-600' : 'text-gray-500'}`}>
                Yearly Billing
              </span>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full">
                Save up to 20%
              </span>
            </div>
          </div>

          {/* Savings Note */}
          {billingCycle === 'yearly' && (
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 text-center">
              <p className="text-green-800 font-medium">
                🎉 Yearly plans save you {calculateSavings(plans[1])}% compared to monthly billing!
              </p>
            </div>
          )}
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl border-2 ${plan.popular ? 'border-purple-500 shadow-xl' : 'border-gray-200'} bg-white overflow-hidden`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-1 rounded-b-lg text-sm font-bold">
                  MOST POPULAR
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold">₹</span>
                      <span className="text-5xl font-bold ml-1">
                        {billingCycle === 'monthly' ? plan.price.monthly : Math.floor(plan.price.yearly / 12)}
                      </span>
                      <span className="text-gray-500 ml-2">/month</span>
                    </div>
                    {billingCycle === 'yearly' && (
                      <p className="text-sm text-gray-500 mt-1">
                        Billed annually at ₹{plan.price.yearly}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`w-full py-3 rounded-xl font-bold ${plan.popular ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                  >
                    {selectedPlan === plan.id ? 'Selected' : 'Choose Plan'}
                  </button>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-lg">What's included:</h4>
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300 mr-3 flex-shrink-0" />
                      )}
                      <span className={feature.included ? 'text-gray-800' : 'text-gray-400'}>{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Amenities Comparison */}
        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">Amenities Comparison</h2>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-6 font-bold">Amenities</th>
                    {plans.map(plan => (
                      <th key={plan.id} className="text-center p-6 font-bold">{plan.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {amenities.map((amenity, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                            {amenity.icon}
                          </div>
                          <span className="font-medium">{amenity.name}</span>
                        </div>
                      </td>
                      {plans.map(plan => (
                        <td key={plan.id} className="text-center p-4">
                          {amenity.included.includes(plan.id) ? (
                            <Check className="w-6 h-6 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-6 h-6 text-gray-300 mx-auto" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Add-ons */}
        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">Optional Add-ons</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {addons.map((addon, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border hover:border-blue-500 hover:shadow-sm transition">
                <h4 className="font-bold text-lg mb-2">{addon.name}</h4>
                <div className="flex items-baseline mb-3">
                  <span className="text-3xl font-bold">₹{addon.price}</span>
                  <span className="text-gray-500 ml-1">/{addon.unit}</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">{addon.desc}</p>
                <button className="w-full py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
                  Add to Plan
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">Pricing FAQs</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h4 className="font-bold text-lg mb-3">Can I switch plans anytime?</h4>
              <p className="text-gray-700">
                Yes! You can upgrade or downgrade your plan at any time. When upgrading, you'll get immediate access to new features. When downgrading, changes take effect at the start of your next billing cycle.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h4 className="font-bold text-lg mb-3">Is there a free trial?</h4>
              <p className="text-gray-700">
                We offer a 7-day free trial for new users on the Premium plan. No credit card required. After the trial, you can choose any plan that suits your needs.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h4 className="font-bold text-lg mb-3">What payment methods do you accept?</h4>
              <p className="text-gray-700">
                We accept all major credit/debit cards, UPI (GPay, PhonePe, Paytm), net banking, and mobile wallets. All payments are secure and encrypted.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-center text-white">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join thousands of students who have found their perfect study space with StudyNest.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/register" className="px-8 py-3 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-100">
                Start Free Trial
              </a>
              <a href="/contact" className="px-8 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10">
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}