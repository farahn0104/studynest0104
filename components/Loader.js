export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="relative">
        {/* Outer ring */}
        <div className="w-16 h-16 border-4 border-blue-200 rounded-full"></div>
        
        {/* Spinning ring */}
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
        
        {/* Center dot */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full"></div>
      </div>
      
      <div className="ml-4">
        <p className="text-gray-600 font-medium">Loading...</p>
        <p className="text-sm text-gray-400">Please wait</p>
      </div>
    </div>
  )
}

// Optional: Page Loader
export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-90 flex flex-col items-center justify-center z-50">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-blue-100 rounded-full"></div>
        <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
      <h2 className="mt-6 text-xl font-semibold text-gray-800">StudyNest</h2>
      <p className="text-gray-500 mt-2">Loading your library experience...</p>
    </div>
  )
}

// Optional: Button Loader
export function ButtonLoader({ text = "Processing..." }) {
  return (
    <div className="flex items-center justify-center gap-2">
      <div className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
      <span>{text}</span>
    </div>
  )
}