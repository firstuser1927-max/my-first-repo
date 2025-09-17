'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

export default function TeacherProfilePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">My Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Teacher Information</CardTitle>
          <CardDescription>
            View and manage your personal information.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                <div>
                    <h3 className="font-semibold">Email</h3>
                    <p>{user?.email}</p>
                </div>
                <div>
                    <h3 className="font-semibold">Role</h3>
                    <p className="capitalize">{user?.role}</p>
                </div>
                <div className="text-center text-gray-500 py-12">
                    <p>Full profile editing features coming soon.</p>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
