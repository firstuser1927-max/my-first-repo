'use client';

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState, useEffect } from "react";
import { QRCodeSVG } from 'qrcode.react';
import { toast } from "sonner";

// Mock data
const myClasses = [
  { id: "cs101", name: "CS 101 - Intro to Comp Sci" },
  { id: "ma203", name: "MA 203 - Calculus II" },
  { id: "phy101", name: "PHY 101 - General Physics" },
];

export default function TeacherDashboard() {
  const [activeSession, setActiveSession] = useState<{ classId: string; className: string } | null>(null);
  const [presentStudents, setPresentStudents] = useState<string[]>([]);
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false);
  const [qrCodeValue, setQrCodeValue] = useState('');
  const [countdown, setCountdown] = useState(60);

  // Timer effect for the QR code dialog
  useEffect(() => {
    if (!isQrDialogOpen) return;

    setCountdown(60); // Reset countdown
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsQrDialogOpen(false);
          toast.warning("QR code has expired.");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isQrDialogOpen]);

  const handleGenerateQr = (classId: string, className: string) => {
    const sessionData = {
      classId,
      timestamp: Date.now(),
    };
    setQrCodeValue(JSON.stringify(sessionData));
    setActiveSession({ classId, className });
    setIsQrDialogOpen(true);
    // Real-time student list would be updated via WebSocket or Firestore listener
    setPresentStudents([]);
  };

  return (
    <>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Teacher Dashboard</h1>

        <div className="grid gap-6 md:grid-cols-2">
          {/* My Classes Section */}
          <Card>
            <CardHeader>
              <CardTitle>My Classes</CardTitle>
              <CardDescription>Select a class to start an attendance session.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {myClasses.map((cls) => (
                  <li key={cls.id} className="flex justify-between items-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
                    <span>{cls.name}</span>
                    <Button onClick={() => handleGenerateQr(cls.id, cls.name)}>
                      Generate QR
                    </Button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Real-time Attendance Section */}
          <Card>
            <CardHeader>
              <CardTitle>Real-Time Attendance</CardTitle>
              <CardDescription>
                {activeSession ? `Session for: ${activeSession.className}` : 'No active session.'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {activeSession ? (
                <ul className="space-y-2">
                  {presentStudents.length > 0 ? (
                    presentStudents.map((student, index) => (
                      <li key={index} className="text-green-600 dark:text-green-400">{student} - Present</li>
                    ))
                  ) : (
                    <p className="text-gray-500">Waiting for students to scan...</p>
                  )}
                </ul>
              ) : (
                <p className="text-gray-500">Please start a session to see live attendance.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* QR Code Dialog */}
      <Dialog open={isQrDialogOpen} onOpenChange={setIsQrDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Scan for Attendance: {activeSession?.className}</DialogTitle>
            <DialogDescription>
              This QR code is valid for a limited time. Students must scan it to be marked present.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center p-4 space-y-4">
            <QRCodeSVG value={qrCodeValue} size={256} />
            <p className="text-2xl font-mono font-bold text-red-500">
              Expires in: {countdown}s
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
