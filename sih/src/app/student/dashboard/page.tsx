'use client';

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

// Mock data
const recentClasses = [
    { name: "CS 101 - Intro to Comp Sci", status: "Present" },
    { name: "MA 203 - Calculus II", status: "Absent" },
    { name: "PHY 101 - General Physics", status: "Present" },
];

export default function StudentDashboard() {
    const { user } = useAuth();

    const handleSuccessfulScan = () => {
        // In a real app, the QR reader's onResult callback would trigger this
        toast.success("Attendance Marked Successfully!");
        // Here you would also make an API call to the backend to record the attendance
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">
                Welcome, <span className="font-normal">{user?.email || 'Student'}</span>!
            </h1>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2 space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <Card className="flex flex-col items-center justify-center p-6">
                            <CardHeader className="text-center">
                                <CardTitle>Mark Attendance</CardTitle>
                                <CardDescription>Scan the QR code from your teacher.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button size="lg">Scan QR Code</Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Scan QR Code</DialogTitle>
                                            <DialogDescription>
                                                Point your camera at the QR code on the screen.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <div className="flex flex-col items-center justify-center p-4 space-y-4">
                                            {/* Placeholder for camera view */}
                                            <div className="w-64 h-64 bg-black rounded-lg flex items-center justify-center">
                                                <div className="w-48 h-48 border-2 border-dashed border-gray-400 rounded-md"></div>
                                            </div>
                                            <p className="text-sm text-center text-gray-500">
                                                <strong>Note:</strong> Camera access is required. This is a placeholder UI.
                                                A real implementation would use a library like `react-qr-reader`.
                                            </p>
                                            <Button onClick={handleSuccessfulScan}>Simulate Successful Scan</Button>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </CardContent>
                        </Card>
                        <Card className="flex flex-col items-center justify-center p-6">
                            <CardHeader className="text-center">
                                <CardTitle>Overall Attendance</CardTitle>
                                <CardDescription>Across all your classes.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-4xl font-bold text-green-600">95%</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                <Card className="md:col-span-1">
                    <CardHeader><CardTitle>Recent Classes</CardTitle></CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {recentClasses.map((cls, index) => (
                                <li key={index} className="flex justify-between items-center text-sm">
                                    <span>{cls.name}</span>
                                    <span className={`font-semibold ${cls.status === 'Present' ? 'text-green-600' : 'text-red-600'}`}>
                                        {cls.status}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
