/**
 * API utility functions for backend communication
 * Currently using mock data - replace with actual API calls when backend is ready
 */

// Mock delay to simulate API call
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Submit claim form data and get recommendations
 * @param {Object} formData - Claim form data
 * @returns {Promise<Array>} Array of recommended insurance policies
 */
export const getRecommendations = async (formData) => {
  // Simulate API call delay
  await delay(1500);
  
  // Mock recommendations data
  const mockRecommendations = [
    {
      id: 1,
      policyName: "Health Shield Premium",
      insuranceType: "Health",
      claimProbability: 85,
      monthlyPremium: 2500,
      coverage: 500000,
      benefits: ["Cashless Treatment", "Pre-existing Coverage", "Maternity Benefits"],
      rating: 4.5,
      provider: "HealthCare Plus"
    },
    {
      id: 2,
      policyName: "LifeGuard Secure",
      insuranceType: "Life",
      claimProbability: 92,
      monthlyPremium: 1800,
      coverage: 1000000,
      benefits: ["Term Life Coverage", "Accidental Death Benefit", "Tax Benefits"],
      rating: 4.7,
      provider: "SecureLife Insurance"
    },
    {
      id: 3,
      policyName: "AutoProtect Comprehensive",
      insuranceType: "Auto",
      claimProbability: 78,
      monthlyPremium: 3200,
      coverage: 750000,
      benefits: ["Zero Depreciation", "Engine Protection", "Roadside Assistance"],
      rating: 4.3,
      provider: "AutoShield Insurance"
    },
    {
      id: 4,
      policyName: "HomeSafe Plus",
      insuranceType: "Home",
      claimProbability: 88,
      monthlyPremium: 1500,
      coverage: 3000000,
      benefits: ["Natural Disaster Coverage", "Theft Protection", "Property Damage"],
      rating: 4.6,
      provider: "HomeSecure Insurance"
    },
    {
      id: 5,
      policyName: "TravelGuard Elite",
      insuranceType: "Travel",
      claimProbability: 75,
      monthlyPremium: 1200,
      coverage: 500000,
      benefits: ["Medical Emergency", "Trip Cancellation", "Baggage Loss"],
      rating: 4.2,
      provider: "TravelSafe Insurance"
    }
  ];
  
  // Filter and sort based on form data (simplified logic)
  return mockRecommendations
    .filter(rec => rec.insuranceType === formData.insuranceType || !formData.insuranceType)
    .slice(0, 5)
    .sort((a, b) => b.claimProbability - a.claimProbability);
};

/**
 * Get dashboard analytics data
 * @returns {Promise<Object>} Dashboard analytics data
 */
export const getDashboardData = async () => {
  await delay(800);
  
  return {
    claimHistory: [
      { month: 'Jan', claims: 12, approved: 10 },
      { month: 'Feb', claims: 15, approved: 13 },
      { month: 'Mar', claims: 18, approved: 16 },
      { month: 'Apr', claims: 14, approved: 12 },
      { month: 'May', claims: 20, approved: 18 },
      { month: 'Jun', claims: 22, approved: 20 },
    ],
    successRate: 87.5,
    totalClaims: 101,
    approvedClaims: 89,
    pendingClaims: 8,
    rejectedClaims: 4,
    insights: [
      { type: 'Health', percentage: 35 },
      { type: 'Auto', percentage: 28 },
      { type: 'Life', percentage: 22 },
      { type: 'Home', percentage: 15 },
    ]
  };
};

/**
 * Submit claim form
 * @param {Object} formData - Claim form data
 * @returns {Promise<Object>} Submission response
 */
export const submitClaimForm = async (formData) => {
  await delay(1000);
  return {
    success: true,
    message: "Claim form submitted successfully",
    claimId: `CLM-${Date.now()}`
  };
};

