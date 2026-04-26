import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
  const navigate = useNavigate()
  const [selectedPolicies, setSelectedPolicies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load selected policies from localStorage
    const loadPolicies = () => {
      try {
        const policies = JSON.parse(localStorage.getItem('selectedPolicies') || '[]')
        // Sort by most recently selected first
        policies.sort((a, b) => new Date(b.selectedAt) - new Date(a.selectedAt))
        setSelectedPolicies(policies)
      } catch (error) {
        console.error('Error loading policies:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPolicies()
  }, [])

  const handleRemovePolicy = (policyId) => {
    if (window.confirm('Are you sure you want to remove this policy?')) {
      try {
        const updatedPolicies = selectedPolicies.filter(p => p.id !== policyId)
        localStorage.setItem('selectedPolicies', JSON.stringify(updatedPolicies))
        setSelectedPolicies(updatedPolicies)
      } catch (error) {
        console.error('Error removing policy:', error)
        alert('Failed to remove policy. Please try again.')
      }
    }
  }

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all selected policies? This action cannot be undone.')) {
      try {
        localStorage.removeItem('selectedPolicies')
        setSelectedPolicies([])
        alert('All policies have been cleared.')
      } catch (error) {
        console.error('Error clearing policies:', error)
        alert('Failed to clear policies. Please try again.')
      }
    }
  }

  // Get icon based on insurance type
  const getIcon = (type) => {
    const icons = {
      Health: '🏥',
      Life: '🛡️',
      Auto: '🚗',
      Home: '🏠',
      Travel: '✈️'
    }
    return icons[type] || '📋'
  }

  // Format date
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch (error) {
      return dateString
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Loading your policies...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">My Profile</h1>
        <p className="text-lg text-gray-600 mb-6">
          View and manage all your selected insurance policies
        </p>
      </div>

      {/* Stats Summary */}
      {selectedPolicies.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">
              {selectedPolicies.length}
            </div>
            <div className="text-gray-600">Total Policies</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              ₹{selectedPolicies.reduce((sum, p) => sum + (p.monthlyPremium || 0), 0).toLocaleString()}
            </div>
            <div className="text-gray-600">Total Monthly Premium</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              ₹{selectedPolicies.reduce((sum, p) => sum + (p.coverage || 0), 0).toLocaleString()}
            </div>
            <div className="text-gray-600">Total Coverage</div>
          </div>
        </div>
      )}

      {/* Policies List */}
      {selectedPolicies.length > 0 ? (
        <>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Selected Policies ({selectedPolicies.length})
            </h2>
            <button
              onClick={handleClearAll}
              className="btn-secondary text-sm"
            >
              Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {selectedPolicies.map((policy) => (
              <div key={policy.id} className="card hover:shadow-xl transition-shadow duration-300">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-4xl">{getIcon(policy.insuranceType)}</div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{policy.policyName}</h3>
                      <p className="text-sm text-gray-500">{policy.provider}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-500">⭐</span>
                    <span className="font-semibold text-gray-700">{policy.rating}</span>
                  </div>
                </div>

                {/* Claim Probability */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Claim Probability</span>
                    <span className="text-sm font-bold text-gray-800">{policy.claimProbability}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${
                        policy.claimProbability >= 85 ? 'bg-green-500' :
                        policy.claimProbability >= 70 ? 'bg-blue-500' :
                        policy.claimProbability >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${policy.claimProbability}%` }}
                    ></div>
                  </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-600">Monthly Premium</p>
                    <p className="text-lg font-bold text-gray-800">
                      ₹{policy.monthlyPremium?.toLocaleString() || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Coverage</p>
                    <p className="text-lg font-bold text-gray-800">
                      ₹{policy.coverage?.toLocaleString() || 'N/A'}
                    </p>
                  </div>
                </div>

                {/* Benefits */}
                {policy.benefits && policy.benefits.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Key Benefits:</p>
                    <ul className="space-y-1">
                      {policy.benefits.slice(0, 3).map((benefit, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <span className="text-green-500 mr-2">✓</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Selected Date */}
                {policy.selectedAt && (
                  <div className="mb-4 p-2 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500">Selected on</p>
                    <p className="text-sm font-medium text-gray-700">{formatDate(policy.selectedAt)}</p>
                  </div>
                )}

                {/* Remove Button */}
                <button
                  onClick={() => handleRemovePolicy(policy.id)}
                  className="w-full btn-secondary mt-4 text-sm"
                >
                  Remove Policy
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <p className="text-xl text-gray-600 mb-4">
            You haven't selected any policies yet.
          </p>
          <p className="text-gray-500 mb-6">
            Browse our recommendations and select policies that match your needs.
          </p>
          <button
            onClick={() => navigate('/claim-form')}
            className="btn-primary"
          >
            Get Recommendations
          </button>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4 mt-8">
        <button
          onClick={() => navigate('/')}
          className="btn-secondary"
        >
          Back to Home
        </button>
        {selectedPolicies.length === 0 && (
          <button
            onClick={() => navigate('/claim-form')}
            className="btn-primary"
          >
            Get Recommendations
          </button>
        )}
      </div>
    </div>
  )
}

export default Profile

