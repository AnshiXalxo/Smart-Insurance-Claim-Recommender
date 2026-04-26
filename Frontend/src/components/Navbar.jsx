import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()
  
  const isActive = (path) => {
    return location.pathname === path ? 'text-primary-600 font-bold' : 'text-gray-700 hover:text-primary-600'
  }
  
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-xl font-bold text-gray-800">Smart Insurance</span>
          </Link>
          
          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`${isActive('/')} transition-colors duration-200`}>
              Home
            </Link>
            <Link to="/recommendations" className={`${isActive('/recommendations')} transition-colors duration-200`}>
              Recommendations
            </Link>
            <Link to="/dashboard" className={`${isActive('/dashboard')} transition-colors duration-200`}>
              Dashboard
            </Link>
            <Link to="/profile" className={`${isActive('/profile')} transition-colors duration-200`}>
              Profile
            </Link>
            <Link to="/about" className={`${isActive('/about')} transition-colors duration-200`}>
              About
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-700 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        
        {/* Mobile Menu */}
        <div className="md:hidden mt-4 space-y-2">
          <Link to="/" className={`block py-2 ${isActive('/')} transition-colors duration-200`}>
            Home
          </Link>
          <Link to="/recommendations" className={`block py-2 ${isActive('/recommendations')} transition-colors duration-200`}>
            Recommendations
          </Link>
          <Link to="/dashboard" className={`block py-2 ${isActive('/dashboard')} transition-colors duration-200`}>
            Dashboard
          </Link>
          <Link to="/profile" className={`block py-2 ${isActive('/profile')} transition-colors duration-200`}>
            Profile
          </Link>
          <Link to="/about" className={`block py-2 ${isActive('/about')} transition-colors duration-200`}>
            About
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

