import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function AdminDashboard() {
  // Mock data for dashboard stats
  const stats = [
    { title: "Total Users", value: "150", description: "Teachers & Students" },
    { title: "Total Fees Collected", value: "$50,000", description: "This academic year" },
    { title: "Attendance Today", value: "92%", description: "Across all classes" },
    { title: "Pending Issues", value: "3", description: "Requires attention" },
  ];

  const recentActivities = [
    "Student 'Jane Doe' marked present for CS 101.",
    "Teacher 'John Smith' was added to the system.",
    "Fee payment received from 'Mike Ross'.",
    "Report generated for 'MA 203'.",
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{stat.title}</CardTitle>
              <CardDescription>{stat.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>
        <Card>
          <CardContent className="p-6">
            <ul className="space-y-2">
              {recentActivities.map((activity, index) => (
                <li key={index} className="text-sm text-gray-700 dark:text-gray-300">
                  - {activity}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
