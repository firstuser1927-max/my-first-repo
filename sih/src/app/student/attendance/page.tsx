import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function StudentAttendancePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">My Attendance</h1>
      <Card>
        <CardHeader>
          <CardTitle>Attendance History</CardTitle>
          <CardDescription>
            View your complete attendance history, filterable by class or date.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center text-gray-500 py-12">
            <p>Detailed attendance view coming soon.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
