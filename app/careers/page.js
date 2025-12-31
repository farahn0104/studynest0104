export default function CareersPage() {
    return (
        <div className="min-h-screen">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4">Careers at StudyNest</h1>
                    <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                        Join us in transforming how students study across India
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">
                        <h2 className="text-2xl font-bold mb-4">Coming Soon!</h2>
                        <p className="text-gray-600 mb-6">
                            We're expanding our team! Career opportunities at StudyNest will be available soon.
                        </p>
                        <p className="text-gray-500">
                            Interested in joining our mission? Send your resume to{' '}
                            <a href="mailto:careers@studynest.com" className="text-blue-600 hover:underline">
                                careers@studynest.com
                            </a>
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-6 mb-12">
                        <div className="p-6 bg-blue-50 rounded-xl">
                            <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                            <div className="text-gray-700">Team Members</div>
                        </div>
                        <div className="p-6 bg-green-50 rounded-xl">
                            <div className="text-3xl font-bold text-green-600 mb-2">10</div>
                            <div className="text-gray-700">Cities</div>
                        </div>
                        <div className="p-6 bg-purple-50 rounded-xl">
                            <div className="text-3xl font-bold text-purple-600 mb-2">50000+</div>
                            <div className="text-gray-700">Students Helped</div>
                        </div>
                    </div>

                    <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                        <h3 className="text-xl font-bold mb-4">Why Work With Us?</h3>
                        <div className="grid sm:grid-cols-2 gap-4 text-left">
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                <div>
                                    <p className="font-medium">Impactful Work</p>
                                    <p className="text-sm text-gray-600">Help thousands of students study better</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                <div>
                                    <p className="font-medium">Flexible Hours</p>
                                    <p className="text-sm text-gray-600">Work when you're most productive</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                <div>
                                    <p className="font-medium">Learning Culture</p>
                                    <p className="text-sm text-gray-600">Continuous growth and development</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                <div>
                                    <p className="font-medium">Great Benefits</p>
                                    <p className="text-sm text-gray-600">Health insurance and wellness programs</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}