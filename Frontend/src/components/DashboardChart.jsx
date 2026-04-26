import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const DashboardChart = ({ data }) => {
  const { claimHistory, successRate, totalClaims, approvedClaims, pendingClaims, rejectedClaims, insights } = data
  
  // Colors for pie chart
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']
  
  // Prepare data for pie chart
  const pieData = insights.map(insight => ({
    name: insight.type,
    value: insight.percentage
  }))
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card text-center">
          <p className="text-sm text-gray-600 mb-2">Success Rate</p>
          <p className="text-3xl font-bold text-green-600">{successRate}%</p>
        </div>
        <div className="card text-center">
          <p className="text-sm text-gray-600 mb-2">Total Claims</p>
          <p className="text-3xl font-bold text-blue-600">{totalClaims}</p>
        </div>
        <div className="card text-center">
          <p className="text-sm text-gray-600 mb-2">Approved</p>
          <p className="text-3xl font-bold text-green-600">{approvedClaims}</p>
        </div>
        <div className="card text-center">
          <p className="text-sm text-gray-600 mb-2">Pending</p>
          <p className="text-3xl font-bold text-yellow-600">{pendingClaims}</p>
        </div>
      </div>
      
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Claim History Chart */}
        <div className="card">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Claim History</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={claimHistory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="claims" fill="#3b82f6" name="Total Claims" />
              <Bar dataKey="approved" fill="#10b981" name="Approved" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        {/* Insights Pie Chart */}
        <div className="card">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Claims by Insurance Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Additional Stats */}
      <div className="mt-6 card">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Additional Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-red-600">{rejectedClaims}</p>
            <p className="text-sm text-gray-600">Rejected Claims</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">{((approvedClaims / totalClaims) * 100).toFixed(1)}%</p>
            <p className="text-sm text-gray-600">Approval Rate</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-purple-600">{totalClaims - approvedClaims - pendingClaims}</p>
            <p className="text-sm text-gray-600">Processed Claims</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardChart

