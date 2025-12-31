'use client'

import { useState } from 'react'
import { Calendar, User, Clock, Tag, ArrowRight, Search, Filter, BookOpen } from 'lucide-react'
import Link from 'next/link'

export default function BlogPage() {
    const [searchTerm, setSearchTerm] = useState('')
    const [activeCategory, setActiveCategory] = useState('all')

    const categories = [
        { id: 'all', name: 'All Posts' },
        { id: 'tips', name: 'Study Tips' },
        { id: 'news', name: 'Library News' },
        { id: 'technology', name: 'Technology' },
        { id: 'productivity', name: 'Productivity' },
        { id: 'health', name: 'Health & Wellness' },
    ]

    const blogPosts = [
        {
            id: 1,
            title: '10 Tips for Effective Library Study Sessions',
            excerpt: 'Learn how to maximize your productivity during library study sessions with these proven techniques.',
            category: 'tips',
            author: 'Dr. Priya Sharma',
            date: 'Mar 15, 2024',
            readTime: '5 min read',
            image: '/api/placeholder/400/250',
            featured: true
        },
        {
            id: 2,
            title: 'New Library Zones: What You Need to Know',
            excerpt: 'Discover our newly introduced premium zones and their special amenities for enhanced studying.',
            category: 'news',
            author: 'Library Management',
            date: 'Mar 12, 2024',
            readTime: '4 min read',
            image: '/api/placeholder/400/250'
        },
        {
            id: 3,
            title: 'The Science of Focus: How to Avoid Distractions',
            excerpt: 'Explore scientific methods to maintain focus and avoid common distractions while studying.',
            category: 'productivity',
            author: 'Rahul Verma',
            date: 'Mar 10, 2024',
            readTime: '7 min read',
            image: '/api/placeholder/400/250'
        },
        {
            id: 4,
            title: 'Digital vs Physical Books: What Works Better?',
            excerpt: 'A comparative study on learning outcomes using digital versus physical study materials.',
            category: 'technology',
            author: 'Tech Research Team',
            date: 'Mar 8, 2024',
            readTime: '6 min read',
            image: '/api/placeholder/400/250'
        },
        {
            id: 5,
            title: 'Ergonomic Study: Importance of Proper Posture',
            excerpt: 'Learn about the health benefits of proper posture during long study sessions.',
            category: 'health',
            author: 'Health Experts',
            date: 'Mar 5, 2024',
            readTime: '4 min read',
            image: '/api/placeholder/400/250'
        },
        {
            id: 6,
            title: 'Group Study Strategies That Actually Work',
            excerpt: 'Effective methods for productive group study sessions without losing focus.',
            category: 'tips',
            author: 'Study Group Experts',
            date: 'Mar 3, 2024',
            readTime: '5 min read',
            image: '/api/placeholder/400/250'
        },
    ]

    const filteredPosts = blogPosts.filter(post => {
        if (activeCategory !== 'all' && post.category !== activeCategory) return false
        if (searchTerm && !post.title.toLowerCase().includes(searchTerm.toLowerCase())) return false
        return true
    })

    const featuredPost = blogPosts.find(post => post.featured)

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
                    <BookOpen className="w-8 h-8 text-purple-600" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">StudyNest Blog</h1>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                    Tips, news, and insights for better studying and library experience
                </p>
            </div>

            {/* Search & Filters */}
            <div className="mb-12">
                <div className="flex flex-col lg:flex-row gap-4 mb-8">
                    {/* Search */}
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search blog posts..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* Categories */}
                    <div className="flex flex-wrap gap-2">
                        {categories.map(category => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`px-4 py-2 rounded-lg border transition ${activeCategory === category.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'}`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                        <Filter className="w-4 h-4" />
                        <span>Showing {filteredPosts.length} posts</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4" />
                        <span>{activeCategory === 'all' ? 'All categories' : categories.find(c => c.id === activeCategory)?.name}</span>
                    </div>
                </div>
            </div>

            {/* Featured Post */}
            {featuredPost && activeCategory === 'all' && (
                <div className="mb-16 bg-linear-to-r from-blue-50 to-purple-50 rounded-2xl overflow-hidden">
                    <div className="grid lg:grid-cols-2 gap-8">
                        <div className="p-8 lg:p-12">
                            <div className="inline-block px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-medium mb-4">
                                Featured Post
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                                {featuredPost.title}
                            </h2>
                            <p className="text-gray-700 mb-6">{featuredPost.excerpt}</p>
                            <div className="flex flex-wrap gap-4 items-center text-sm text-gray-600 mb-6">
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    <span>{featuredPost.author}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>{featuredPost.date}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    <span>{featuredPost.readTime}</span>
                                </div>
                            </div>
                            <button className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
                                Read Full Article
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="relative min-h-[300px] lg:min-h-full">
                            <div className="absolute inset-0 bg-linear-to-l from-blue-500/20 to-purple-500/20"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-6xl font-bold text-white/30">📚</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map(post => (
                    <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
                        {/* Image */}
                        <div className="h-48 bg-linear-to-r from-blue-100 to-purple-100 relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-4xl">{post.category === 'tips' ? '💡' : post.category === 'news' ? '📢' : '📚'}</div>
                            </div>
                            <div className="absolute top-4 left-4">
                                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium">
                                    {categories.find(c => c.id === post.category)?.name}
                                </span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                                {post.title}
                            </h3>
                            <p className="text-gray-600 mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>

                            {/* Meta */}
                            <div className="flex flex-wrap gap-3 items-center text-sm text-gray-500 mb-6">
                                <div className="flex items-center gap-1">
                                    <User className="w-4 h-4" />
                                    <span>{post.author}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    <span>{post.date}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    <span>{post.readTime}</span>
                                </div>
                            </div>

                            <button className="w-full py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition flex items-center justify-center gap-2">
                                Read More
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* No Results */}
            {filteredPosts.length === 0 && (
                <div className="text-center py-16">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Search className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">No posts found</h3>
                    <p className="text-gray-600 mb-6">
                        Try a different search term or category
                    </p>
                    <button
                        onClick={() => {
                            setSearchTerm('')
                            setActiveCategory('all')
                        }}
                        className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                    >
                        Clear Filters
                    </button>
                </div>
            )}

            {/* Newsletter */}
            <div className="mt-16 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">Stay Updated</h2>
                <p className="text-blue-100 mb-6 max-w-md mx-auto">
                    Subscribe to our newsletter for weekly study tips and library updates
                </p>
                <div className="max-w-md mx-auto flex gap-3">
                    <input
                        type="email"
                        placeholder="Your email address"
                        className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                    <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition">
                        Subscribe
                    </button>
                </div>
                <p className="text-sm text-blue-200 mt-4">
                    No spam. Unsubscribe anytime.
                </p>
            </div>
        </div>
    )
}