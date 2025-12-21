'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { BarChart3, Users, Calendar, DollarSign, TrendingUp } from 'lucide-react'

export default function DashboardStats() {
  const stats = [
    { title: 'Total Revenue', value: '$45,231.89', change: '+20.1%', icon: DollarSign, color: 'bg-purple-500' },
    { title: 'New Users', value: '2,347', change: '+18%', icon: Users, color: 'bg-blue-500' },
    { title: 'Event Bookings', value: '1,234', change: '+12%', icon: Calendar, color: 'bg-green-500' },
    { title: 'Conversion Rate', value: '3.2%', change: '+2%', icon: TrendingUp, color: 'bg-orange-500' },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <p className={`text-xs mt-1 ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
