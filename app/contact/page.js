'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Mail, Phone, MapPin, Clock, MessageSquare,
  Send, CheckCircle, AlertCircle, Headphones,
  Building, Users, Video, MessageCircle,
  Calendar, ExternalLink, Sparkles
} from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('general')

  const contactInfo = [
    { icon: <Phone />, title: 'Phone', value: '+91 98765 43210', desc: 'Mon-Sat, 9AM-8PM', action: 'tel:+919876543210' },
    { icon: <Mail />, title: 'Email', value: 'support@studynest.com', desc: '24/7 Support', action: 'mailto:support@studynest.com' },
    { icon: <MapPin />, title: 'Head Office', value: '123 Knowledge Street', desc: 'Mumbai, Maharashtra', action: 'https://maps.google.com' },
    { icon: <Clock />, title: 'Business Hours', value: '9:00 AM - 10:00 PM', desc: '7 days a week', action: null },
  ]

  const departments = [
    { name: 'Customer Support', email: 'support@studynest.com', phone: '+91 98765 43210', icon: <Headphones /> },
    { name: 'Partner Libraries', email: 'partners@studynest.com', phone: '+91 98765 43211', icon: <Building /> },
    { name: 'Technical Issues', email: 'tech@studynest.com', phone: '+91 98765 43212', icon: <MessageSquare /> },
    { name: 'Careers', email: 'careers@studynest.com', phone: '+91 98765 43213', icon: <Users /> },
  ]

  const inquiryTypes = [
    { id: 'general', label: 'General Inquiry', icon: '📝' },
    { id: 'booking', label: 'Booking Help', icon: '🎯' },
    { id: 'payment', label: 'Payment Issue', icon: '💳' },
    { id: 'technical', label: 'Technical Support', icon: '🔧' },
    { id: 'partnership', label: 'Library Partnership', icon: '🤝' },
    { id: 'feedback', label: 'Feedback', icon: '🌟' },
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitted(true)
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
    }, 2000)
  }

  const handleLiveChat = () => {
    // Simulate live chat opening
    const chatWindow = window.open('', '_blank', 'width=400,height=600')
    if (chatWindow) {
      chatWindow.document.write(`
        <html>
          <head>
            <title>StudyNest Live Chat</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              .chat-container { max-width: 400px; margin: 0 auto; }
              .message { margin: 10px 0; padding: 10px; border-radius: 10px; }
              .user { background: #007bff; color: white; text-align: right; }
              .agent { background: #e9ecef; text-align: left; }
              input { width: 100%; padding: 10px; margin: 10px 0; }
              button { background: #007bff; color: white; border: none; padding: 10px 20px; }
            </style>
          </head>
          <body>
            <div class="chat-container">
              <h2>StudyNest Live Chat</h2>
              <div class="message agent">Hi! How can I help you today?</div>
              <input type="text" placeholder="Type your message..." id="messageInput">
              <button onclick="sendMessage()">Send</button>
            </div>
            <script>
              function sendMessage() {
                const input = document.getElementById('messageInput');
                if (input.value.trim()) {
                  const container = document.querySelector('.chat-container');
                  const userMsg = document.createElement('div');
                  userMsg.className = 'message user';
                  userMsg.textContent = input.value;
                  container.appendChild(userMsg);
                  input.value = '';
                  
                  // Simulate agent response
                  setTimeout(() => {
                    const agentMsg = document.createElement('div');
                    agentMsg.className = 'message agent';
                    agentMsg.textContent = 'Thanks for your message. Our team will respond shortly.';
                    container.appendChild(agentMsg);
                  }, 1000);
                }
              }
            </script>
          </body>
        </html>
      `)
    }
  }

  const handleScheduleCall = () => {
    // In real app, integrate with calendar service
    window.open('https://calendly.com/studynest/support', '_blank')
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Message Sent Successfully!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for contacting us. Our team will get back to you within 24 hours.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => setIsSubmitted(false)}
              className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
            >
              Send Another Message
            </button>
            <Link href="/">
              <button className="w-full py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50">
                Back to Home
              </button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Get in Touch</h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            We're here to help! Choose your preferred way to connect with our team.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Quick Contact Options */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <button
            onClick={handleLiveChat}
            className="p-6 bg-white rounded-xl shadow-md border hover:border-blue-500 hover:shadow-lg transition text-left group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">Live Chat</h3>
            <p className="text-gray-600 text-sm mb-3">Instant help from our support team</p>
            <div className="flex items-center text-blue-600 group-hover:text-blue-700">
              <span className="text-sm font-medium">Chat Now</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </div>
          </button>

          <button
            onClick={handleScheduleCall}
            className="p-6 bg-white rounded-xl shadow-md border hover:border-green-500 hover:shadow-lg transition text-left group"
          >
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-4 group-hover:bg-green-600 group-hover:text-white">
              <Video className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">Schedule Call</h3>
            <p className="text-gray-600 text-sm mb-3">Book a 1:1 video call with our team</p>
            <div className="flex items-center text-green-600 group-hover:text-green-700">
              <span className="text-sm font-medium">Book Now</span>
              <Calendar className="w-4 h-4 ml-2" />
            </div>
          </button>

          <Link href="/faq">
            <div className="p-6 bg-white rounded-xl shadow-md border hover:border-purple-500 hover:shadow-lg transition text-left group cursor-pointer">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-4 group-hover:bg-purple-600 group-hover:text-white">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Browse FAQ</h3>
              <p className="text-gray-600 text-sm mb-3">Instant answers to common questions</p>
              <div className="flex items-center text-purple-600 group-hover:text-purple-700">
                <span className="text-sm font-medium">View FAQ</span>
                <ExternalLink className="w-4 h-4 ml-2" />
              </div>
            </div>
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Information */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Contact Information
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold">{info.title}</h4>
                      {info.action ? (
                        <a href={info.action} className="text-gray-900 hover:text-blue-600 block">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-900">{info.value}</p>
                      )}
                      <p className="text-sm text-gray-500">{info.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Departments */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Building className="w-5 h-5" />
                Departments
              </h3>
              <div className="space-y-4">
                {departments.map((dept, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4 py-3">
                    <div className="flex items-center gap-3 mb-1">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600">
                        {dept.icon}
                      </div>
                      <h4 className="font-semibold">{dept.name}</h4>
                    </div>
                    <a href={`mailto:${dept.email}`} className="text-sm text-blue-600 hover:underline block">
                      {dept.email}
                    </a>
                    <a href={`tel:${dept.phone}`} className="text-sm text-gray-500 hover:text-gray-700">
                      {dept.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Response Time */}
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="text-sm text-yellow-800 font-medium">Response Time</p>
                  <p className="text-xs text-yellow-700">
                    • General inquiries: 2-4 hours<br/>
                    • Urgent issues: 30 minutes<br/>
                    • Business hours: Mon-Sun, 9AM-10PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

              {/* Inquiry Type Tabs */}
              <div className="mb-6">
                <p className="text-sm font-medium text-gray-700 mb-3">Select Inquiry Type:</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {inquiryTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => {
                        setActiveTab(type.id)
                        setFormData({...formData, subject: type.label})
                      }}
                      className={`p-3 rounded-lg border text-sm flex items-center justify-center gap-2 ${activeTab === type.id ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      <span>{type.icon}</span>
                      <span>{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="How can we help you?"
                      required
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Please describe your issue or question in detail..."
                    required
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </button>
                  <p className="text-sm text-gray-500 text-center sm:text-left">
                    By submitting, you agree to our Terms and Privacy Policy
                  </p>
                </div>
              </form>
            </div>

            {/* Map/Locations */}
            <div className="mt-8">
              <h3 className="text-xl font-bold mb-6">Our Locations</h3>
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <h4 className="font-bold">Mumbai HQ</h4>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">123 Knowledge Street, Mumbai</p>
                  <p className="text-gray-500 text-sm">Open: 8AM - 10PM</p>
                  <a href="#" className="text-blue-600 text-sm hover:underline mt-2 inline-block">Get Directions →</a>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <h4 className="font-bold">Delhi Office</h4>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">45 Education Lane, Delhi</p>
                  <p className="text-gray-500 text-sm">Open: 9AM - 9PM</p>
                  <a href="#" className="text-blue-600 text-sm hover:underline mt-2 inline-block">Get Directions →</a>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <h4 className="font-bold">Bangalore Center</h4>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">78 Tech Park, Bangalore</p>
                  <p className="text-gray-500 text-sm">Open: 7AM - 11PM</p>
                  <a href="#" className="text-blue-600 text-sm hover:underline mt-2 inline-block">Get Directions →</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}