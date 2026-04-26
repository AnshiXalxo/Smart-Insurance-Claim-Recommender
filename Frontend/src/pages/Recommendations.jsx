import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import RecommendationCard from '../components/RecommendationCard'
import Loader from '../components/Loader'
import { getRecommendations } from '../utils/api'

const Recommendations = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState(null)
  const [selectedPolicy, setSelectedPolicy] = useState(null)
  
  useEffect(() => {
    // Get form data from location state or use default
    const data = location.state?.formData || {
      age: 30,
      income: 500000,
      insuranceType: 'Health',
      previousClaims: 0
    }
    
    setFormData(data)
    
    // Fetch recommendations
    const fetchRecommendations = async () => {
      try {
        setLoading(true)
        const results = await getRecommendations(data)
        setRecommendations(results)
      } catch (error) {
        console.error('Error fetching recommendations:', error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchRecommendations()
  }, [location.state])
  
  const handleSelectPolicy = (policy) => {
    try {
      // Store selected policy in localStorage
      const selectedPolicies = JSON.parse(localStorage.getItem('selectedPolicies') || '[]')
      selectedPolicies.push({
        ...policy,
        selectedAt: new Date().toISOString()
      })
      localStorage.setItem('selectedPolicies', JSON.stringify(selectedPolicies))
      
      // Update state to show selected policy
      setSelectedPolicy(policy)
      
      // Show success message
      alert(`Policy "${policy.policyName}" has been selected successfully!`)
    } catch (error) {
      console.error('Error selecting policy:', error)
      alert('Failed to select policy. Please try again.')
    }
  }
  
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Loader />
      </div>
    )
  }
  
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Your Personalized Recommendations
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Based on your profile, we've found the best insurance policies for you
        </p>
        {formData && (
          <div className="inline-flex items-center space-x-4 bg-white rounded-lg shadow-md px-6 py-3 mb-6">
            <span className="text-sm text-gray-600">Age: <strong>{formData.age}</strong></span>
            <span className="text-sm text-gray-600">Income: <strong>₹{formData.income?.toLocaleString()}</strong></span>
            <span className="text-sm text-gray-600">Type: <strong>{formData.insuranceType}</strong></span>
          </div>
        )}
      </div>
      
      {/* Selected Policy Success Message */}
      {selectedPolicy && (
        <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          <p className="font-semibold">✓ Policy Selected Successfully!</p>
          <p>You have selected: <strong>{selectedPolicy.policyName}</strong></p>
        </div>
      )}
      
      {/* Recommendations Grid */}
      {recommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {recommendations.map((recommendation) => (
            <RecommendationCard
              key={recommendation.id}
              recommendation={recommendation}
              onSelectPolicy={handleSelectPolicy}
            />
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <p className="text-xl text-gray-600 mb-4">
            No recommendations found. Please try adjusting your criteria.
          </p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Go Back to Home
          </button>
        </div>
      )}
      
      {/* Action Buttons */}
      <div className="flex justify-center space-x-4 mt-8">
        <button
          onClick={() => navigate('/')}
          className="btn-secondary"
        >
          Start Over
        </button>
        <button
          onClick={() => navigate('/dashboard')}
          className="btn-primary"
        >
          View Dashboard
        </button>
      </div>
    </div>
  )
}

export default Recommendations

