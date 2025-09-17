import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function FeesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Fee Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>Student Fee Status</CardTitle>
          <CardDescription>
            Here you can view and track the fee status for all students.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center text-gray-500 py-12">
            <p>Fee management interface coming soon.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
