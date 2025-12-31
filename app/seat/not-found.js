import Link from 'next/link'

export default function SeatNotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-4xl font-bold mb-4">Seat Not Found</h1>
                <p className="text-gray-600 mb-8">The seat you're looking for doesn't exist or has been removed.</p>
                <Link href="/layout-view">
                    <button className="px-6 py-3 bg-blue-600 text-white rounded-xl">
                        Browse Available Seats
                    </button>
                </Link>
            </div>
        </div>
    )
}