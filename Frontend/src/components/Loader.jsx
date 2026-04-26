const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <div className="relative">
        {/* Spinning circle */}
        <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
        
        {/* Inner dot */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
        </div>
      </div>
      
      <p className="mt-4 text-gray-600 font-medium">Loading recommendations...</p>
    </div>
  )
}

export default Loader

