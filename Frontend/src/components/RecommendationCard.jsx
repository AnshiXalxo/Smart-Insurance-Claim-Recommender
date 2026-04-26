const RecommendationCard = ({ recommendation, onSelectPolicy }) => {
  const { policyName, insuranceType, claimProbability, monthlyPremium, coverage, benefits, rating, provider } = recommendation
  
  const handleSelectPolicy = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (onSelectPolicy) {
      onSelectPolicy(recommendation)
    } else {
      // Fallback behavior: show confirmation and store in localStorage
      const confirmed = window.confirm(
        `Are you sure you want to select "${policyName}"?\n\nMonthly Premium: ₹${monthlyPremium.toLocaleString()}\nCoverage: ₹${coverage.toLocaleString()}`
      )
      if (confirmed) {
        try {
          // Store selected policy in localStorage
          const selectedPolicies = JSON.parse(localStorage.getItem('selectedPolicies') || '[]')
          selectedPolicies.push({
            ...recommendation,
            selectedAt: new Date().toISOString()
          })
          localStorage.setItem('selectedPolicies', JSON.stringify(selectedPolicies))
          alert(`Policy "${policyName}" has been selected successfully!`)
        } catch (error) {
          console.error('Error selecting policy:', error)
          alert('Failed to select policy. Please try again.')
        }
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
  
  // Get color based on claim probability
  const getProbabilityColor = (probability) => {
    if (probability >= 85) return 'bg-green-500'
    if (probability >= 70) return 'bg-blue-500'
    if (probability >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }
  
  return (
    <div className="card hover:scale-105 transition-transform duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-4xl">{getIcon(insuranceType)}</div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{policyName}</h3>
            <p className="text-sm text-gray-500">{provider}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <span className="text-yellow-500">⭐</span>
          <span className="font-semibold text-gray-700">{rating}</span>
        </div>
      </div>
      
      {/* Claim Probability Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Claim Probability</span>
          <span className="text-sm font-bold text-gray-800">{claimProbability}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${getProbabilityColor(claimProbability)}`}
            style={{ width: `${claimProbability}%` }}
          ></div>
        </div>
      </div>
      
      {/* Details */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-600">Monthly Premium</p>
          <p className="text-lg font-bold text-gray-800">₹{monthlyPremium.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Coverage</p>
          <p className="text-lg font-bold text-gray-800">₹{coverage.toLocaleString()}</p>
        </div>
      </div>
      
      {/* Benefits */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Key Benefits:</p>
        <ul className="space-y-1">
          {benefits.map((benefit, index) => (
            <li key={index} className="flex items-center text-sm text-gray-600">
              <span className="text-green-500 mr-2">✓</span>
              {benefit}
            </li>
          ))}
        </ul>
      </div>
      
      {/* Action Button */}
      <button 
        type="button"
        className="w-full btn-primary mt-4 cursor-pointer active:scale-95"
        onClick={handleSelectPolicy}
        aria-label={`Select ${policyName} policy`}
      >
        Select This Policy
      </button>
    </div>
  )
}

export default RecommendationCard

