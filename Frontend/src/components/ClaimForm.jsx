import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Loader from './Loader'

const ClaimForm = ({ onSubmit }) => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    age: '',
    income: '',
    insuranceType: '',
    previousClaims: '',
    medicalHistory: '',
    occupation: '',
    coverageAmount: '',
    duration: ''
  })
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Call the onSubmit callback if provided
    if (onSubmit) {
      onSubmit(formData)
    }
    
    // Navigate to recommendations page
    navigate('/recommendations', { state: { formData } })
  }
  
  if (loading) {
    return <Loader />
  }
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="card">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Claim Form</h2>
        <p className="text-gray-600 mb-6">
          Please fill in the following information to get personalized insurance recommendations.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Age */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Age <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
              min="18"
              max="100"
              className="input-field"
              placeholder="Enter your age"
            />
          </div>
          
          {/* Income */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Annual Income (₹) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="income"
              value={formData.income}
              onChange={handleChange}
              required
              min="0"
              className="input-field"
              placeholder="Enter your annual income"
            />
          </div>
          
          {/* Insurance Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Insurance Type <span className="text-red-500">*</span>
            </label>
            <select
              name="insuranceType"
              value={formData.insuranceType}
              onChange={handleChange}
              required
              className="input-field"
            >
              <option value="">Select insurance type</option>
              <option value="Health">Health Insurance</option>
              <option value="Life">Life Insurance</option>
              <option value="Auto">Auto Insurance</option>
              <option value="Home">Home Insurance</option>
              <option value="Travel">Travel Insurance</option>
            </select>
          </div>
          
          {/* Previous Claims */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of Previous Claims
            </label>
            <input
              type="number"
              name="previousClaims"
              value={formData.previousClaims}
              onChange={handleChange}
              min="0"
              className="input-field"
              placeholder="Enter number of previous claims"
            />
          </div>
          
          {/* Medical History */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Medical History
            </label>
            <textarea
              name="medicalHistory"
              value={formData.medicalHistory}
              onChange={handleChange}
              rows="3"
              className="input-field"
              placeholder="Enter any relevant medical history"
            />
          </div>
          
          {/* Occupation */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Occupation
            </label>
            <input
              type="text"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              className="input-field"
              placeholder="Enter your occupation"
            />
          </div>
          
          {/* Coverage Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Desired Coverage Amount (₹)
            </label>
            <input
              type="number"
              name="coverageAmount"
              value={formData.coverageAmount}
              onChange={handleChange}
              min="0"
              className="input-field"
              placeholder="Enter desired coverage amount"
            />
          </div>
          
          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Policy Duration (years)
            </label>
            <select
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              className="input-field"
            >
              <option value="">Select duration</option>
              <option value="1">1 Year</option>
              <option value="5">5 Years</option>
              <option value="10">10 Years</option>
              <option value="20">20 Years</option>
              <option value="30">30 Years</option>
            </select>
          </div>
          
          {/* Submit Button */}
          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
            >
              Get Recommendations
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ClaimForm

