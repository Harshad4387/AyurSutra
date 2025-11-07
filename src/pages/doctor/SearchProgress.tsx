import { useState } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp } from "lucide-react";

const COLORS = ["#4ade80", "#f87171"]; // green (done), red (remaining)

const PatientProgress = () => {
  const [email, setEmail] = useState("");
  const [progressData, setProgressData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const token = userData?.token;

  const handleFetchProgress = async () => {
    if (!email) {
      toast.error("Please enter patient's email");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/doctor/get-progress-patient`,
        { email },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Progress fetched successfully!");

      const { totalTasks, completedTasks, progressPercent } = response.data;

      setProgressData({
        totalTasks,
        completedTasks,
        remainingTasks: totalTasks - completedTasks,
        progressPercent: parseFloat(progressPercent),
      });
    } catch (error: any) {
      console.error("Error fetching progress:", error);
      toast.error(error.response?.data?.message || "Failed to fetch progress");
      setProgressData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Patient Progress Overview</h1>
        <p className="text-muted-foreground">
          Enter patient's email to check their progress
        </p>
      </div>

      {/* Search Input */}
      <Card className="p-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <Input
            type="email"
            placeholder="Enter patient email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button onClick={handleFetchProgress} disabled={loading}>
            {loading ? "Fetching..." : "Get Progress"}
          </Button>
        </div>
      </Card>

      {/* Progress Display */}
      {progressData && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Progress Report
            </CardTitle>
          </CardHeader>

          <CardContent className="grid md:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="flex items-center justify-center h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    dataKey="value"
                    data={[
                      { name: "Completed Tasks", value: progressData.completedTasks },
                      { name: "Remaining Tasks", value: progressData.remainingTasks },
                    ]}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    label
                  >
                    {[
                      { name: "Completed Tasks", value: progressData.completedTasks },
                      { name: "Remaining Tasks", value: progressData.remainingTasks },
                    ].map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Progress Stats */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Summary</h3>
              <div className="space-y-2">
                <p>
                  <span className="font-medium">Total Tasks:</span> {progressData.totalTasks}
                </p>
                <p>
                  <span className="font-medium text-green-600">Completed Tasks:</span>{" "}
                  {progressData.completedTasks}
                </p>
                <p>
                  <span className="font-medium text-red-500">Remaining Tasks:</span>{" "}
                  {progressData.remainingTasks}
                </p>
                <p className="text-lg font-bold text-primary">
                  Progress: {progressData.progressPercent}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PatientProgress;
