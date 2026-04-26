import { useState, useEffect } from 'react'
import DashboardChart from '../components/DashboardChart'
import Loader from '../components/Loader'
import { getDashboardData } from '../utils/api'

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        const data = await getDashboardData()
        setDashboardData(data)
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchDashboardData()
  }, [])
  
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Loader />
      </div>
    )
  }
  
  if (!dashboardData) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="card text-center py-12">
          <p className="text-xl text-gray-600">Unable to load dashboard data. Please try again later.</p>
        </div>
      </div>
    )
  }
  
  return (
    <div>
      {/* Header */}
      <div className="bg-white shadow-md py-6 mb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600 mt-2">View your claim history and insights</p>
        </div>
      </div>
      
      {/* Dashboard Content */}
      <DashboardChart data={dashboardData} />
    </div>
  )
}

export default Dashboard

