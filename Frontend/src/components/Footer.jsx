const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Smart Insurance</h3>
            <p className="text-gray-400">
              Your trusted partner for intelligent insurance claim recommendations.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="/recommendations" className="hover:text-white transition-colors">Recommendations</a>
              </li>
              <li>
                <a href="/dashboard" className="hover:text-white transition-colors">Dashboard</a>
              </li>
              <li>
                <a href="/profile" className="hover:text-white transition-colors">Profile</a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition-colors">About</a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Email: support@smartinsurance.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Insurance St, City, State 12345</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2025 Smart Insurance Claim Recommender. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

