import Link from 'next/link'
import { Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">CRM System</h1>
          <p className="text-gray-600">Manage your customers and relationships efficiently</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/customers" className="group">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <Users className="h-8 w-8 text-blue-600" />
                <span className="text-sm text-gray-500">Manage</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Customers</h3>
              <p className="text-gray-600 text-sm">View and manage your customer database</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
