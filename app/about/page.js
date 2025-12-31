'use client'

import { 
  Target, Users, Globe, Award, BookOpen, Heart, 
  Calendar, TrendingUp, Shield, Star, Coffee 
} from 'lucide-react'

export default function AboutPage() {
  const team = [
    { name: 'Rajesh Kumar', role: 'Founder & CEO', image: 'RK', exp: '10+ years in EdTech' },
    { name: 'Priya Sharma', role: 'Head of Operations', image: 'PS', exp: '8+ years in management' },
    { name: 'Amit Patel', role: 'Tech Lead', image: 'AP', exp: '7+ years in development' },
    { name: 'Neha Gupta', role: 'Customer Success', image: 'NG', exp: '6+ years in support' },
  ]

  const milestones = [
    { year: '2020', title: 'Founded', desc: 'Started with 1 library in Mumbai' },
    { year: '2021', title: '10,000 Users', desc: 'Crossed 10K registered users' },
    { year: '2022', title: 'Expansion', desc: 'Launched in 5 cities' },
    { year: '2023', title: 'Award', desc: 'Best EdTech Startup 2023' },
    { year: '2024', title: 'Present', desc: 'Serving 50,000+ students' },
  ]

  const values = [
    { icon: <Heart />, title: 'Student First', desc: 'Every decision centers around student needs' },
    { icon: <Shield />, title: 'Trust & Safety', desc: 'Secure platform with data protection' },
    { icon: <Globe />, title: 'Accessibility', desc: 'Affordable pricing for all students' },
    { icon: <TrendingUp />, title: 'Innovation', desc: 'Constantly improving user experience' },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-12 sm:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">About StudyNest</h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto">
            We're on a mission to transform how students find and book study spaces across India.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl sm:text-3xl font-bold">Our Story</h2>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-12">
            <p className="text-gray-700 text-lg mb-6">
              Founded in 2020 by a group of college students who struggled to find quiet study spaces, 
              StudyNest began as a simple solution to a common problem. Today, we've grown into India's 
              leading library seat booking platform.
            </p>
            <p className="text-gray-700 text-lg">
              What started with one library in Mumbai has expanded to over 50 partner libraries across 
              10 cities, helping thousands of students find their perfect study spot every day.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-700 mb-2">50K+</div>
              <div className="text-gray-600">Active Students</div>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-xl">
              <div className="text-3xl font-bold text-green-700 mb-2">50+</div>
              <div className="text-gray-600">Partner Libraries</div>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-xl">
              <div className="text-3xl font-bold text-purple-700 mb-2">10</div>
              <div className="text-gray-600">Cities</div>
            </div>
            <div className="text-center p-6 bg-yellow-50 rounded-xl">
              <div className="text-3xl font-bold text-yellow-700 mb-2">98%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-8 h-8 text-blue-600" />
                <h3 className="text-2xl font-bold">Our Mission</h3>
              </div>
              <p className="text-gray-700">
                To make quality study spaces accessible, affordable, and bookable for every student in India, 
                eliminating the stress of finding a place to study.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Globe className="w-8 h-8 text-purple-600" />
                <h3 className="text-2xl font-bold">Our Vision</h3>
              </div>
              <p className="text-gray-700">
                To become India's largest network of smart study spaces, integrating technology to create 
                seamless studying experiences across the country.
              </p>
            </div>
          </div>

          {/* Team */}
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Meet Our Team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {member.image}
                </div>
                <h4 className="text-lg font-bold mb-1">{member.name}</h4>
                <p className="text-blue-600 mb-2">{member.role}</p>
                <p className="text-sm text-gray-600">{member.exp}</p>
              </div>
            ))}
          </div>

          {/* Values */}
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Our Values</h2>
          <div className="grid sm:grid-cols-2 gap-6 mb-16">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold mb-2">{value.title}</h4>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Our Journey</h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 h-full w-0.5 bg-gray-300 transform md:-translate-x-1/2"></div>
            
            {milestones.map((milestone, index) => (
              <div key={index} className={`relative mb-8 ${index % 2 === 0 ? 'md:text-right md:pr-8 md:pl-0' : 'md:text-left md:pl-8'} ${index === milestones.length - 1 ? 'mb-0' : ''}`}>
                <div className={`bg-white p-6 rounded-xl shadow-md max-w-md ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                  <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                  <h4 className="text-xl font-bold mb-2">{milestone.title}</h4>
                  <p className="text-gray-600">{milestone.desc}</p>
                </div>
                {/* Dot on timeline */}
                <div className="absolute top-6 w-4 h-4 bg-blue-600 rounded-full border-4 border-white transform -translate-x-1.5 md:left-1/2 md:-translate-x-1/2"></div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-center text-white">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">Join Our Mission</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Whether you're a student looking for study spaces or a library wanting to partner with us, 
              we'd love to connect.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="px-8 py-3 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-100">
                Contact Us
              </a>
              <a href="/careers" className="px-8 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10">
                View Careers
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}