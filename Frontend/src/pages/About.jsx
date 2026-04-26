const About = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="card mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">About Smart Insurance Claim Recommender</h1>
        
        <div className="prose max-w-none">
          <p className="text-lg text-gray-600 mb-6">
            Smart Insurance Claim Recommender is an intelligent platform designed to help users find the best 
            insurance policies tailored to their specific needs and circumstances. Our AI-powered system analyzes 
            your profile, claim history, and requirements to provide personalized recommendations with claim 
            probability scores.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            Our mission is to simplify the insurance selection process by leveraging advanced algorithms and 
            machine learning to match users with the most suitable insurance policies. We aim to increase 
            transparency and help users make informed decisions about their insurance needs.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Key Features</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>AI-powered recommendation engine</li>
            <li>Claim probability analysis</li>
            <li>Comprehensive insurance type coverage (Health, Life, Auto, Home, Travel)</li>
            <li>Detailed analytics and insights dashboard</li>
            <li>User-friendly interface with responsive design</li>
            <li>Fast and efficient processing</li>
          </ul>
          
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">How We Help</h2>
          <p className="text-gray-600 mb-4">
            By analyzing various factors such as age, income, insurance type, previous claims, and medical history, 
            our system provides:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Personalized policy recommendations</li>
            <li>Claim success probability scores</li>
            <li>Cost-benefit analysis</li>
            <li>Policy comparison tools</li>
            <li>Historical claim analytics</li>
          </ul>
          
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Technology Stack</h2>
          <p className="text-gray-600 mb-4">
            Built with modern web technologies:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>React - For building interactive user interfaces</li>
            <li>Vite - For fast development and build tooling</li>
            <li>Tailwind CSS - For modern, responsive styling</li>
            <li>Recharts - For data visualization and analytics</li>
            <li>React Router - For seamless navigation</li>
          </ul>
        </div>
      </div>
      
      {/* Team Section */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Us</h2>
        <p className="text-gray-600 mb-4">
          Have questions or need assistance? We're here to help!
        </p>
        <div className="space-y-2 text-gray-600">
          <p><strong>Email:</strong> support@smartinsurance.com</p>
          <p><strong>Phone:</strong> +1 (555) 123-4567</p>
          <p><strong>Address:</strong> 123 Insurance St, City, State 12345</p>
        </div>
      </div>
    </div>
  )
}

export default About

