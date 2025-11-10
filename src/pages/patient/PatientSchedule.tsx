import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// Optional: if you use a toast library, import it and call toast.success/error in handleFileChange.
// import { toast } from "sonner";

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const PatientSchedule = () => {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [schedules, setSchedules] = useState([]); // backend -> { scheduleId, day, tasks:[{ taskId, taskName, description, time, isDone, food? }] }
  const [loading, setLoading] = useState(true);
  const [markingTask, setMarkingTask] = useState<string | null>(null);
  const [uploadingTask, setUploadingTask] = useState<string | null>(null);

  // 🍽️ Keywords that allow uploads for nutrition-related tasks
  const FOOD_KEYWORDS = [
    "breakfast",
    "lunch",
    "dinner",
    "snack",
    "meal",
    "eat",
    "eating",
    "diet",
    "food",
    "protein",
    "carb",
    "calorie",
    "nutrition",
    "hydration",
    "water",
    "drink",
    "beverage",
    "milk",
    "fruit",
    "vegetable",
  ];

  const isUploadEnabled = (taskName = "") => {
    const name = String(taskName).toLowerCase();
    return FOOD_KEYWORDS.some((k) => name.includes(k));
  };

  const handleUploadClick = (scheduleId: string, taskId: string) => {
    const input = document.getElementById(
      `upload-${scheduleId}-${taskId}`
    ) as HTMLInputElement | null;
    if (input) input.click();
  };

  const handleFileChange = async (
    scheduleId: string,
    taskId: string,
    file?: File
  ) => {
    if (!file) return;
    try {
      setUploadingTask(taskId);
      console.log("📤 Selected file for upload:", {
        scheduleId,
        taskId,
        fileName: file.name,
        file,
      });

      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      if (!backendUrl) {
        throw new Error("Backend URL not found. Check your .env file.");
      }

      const url = `${backendUrl}/api/patient/detect/analyze-food`;
      console.log("🌐 POST ->", url);

      const formData = new FormData();
      formData.append("file", file);
      formData.append("scheduleId", scheduleId);
      formData.append("taskId", taskId);

      const response = await axios.post(url, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("✅ Upload / analyze response:", response.data);

      const { status, foodMatchResult } = response.data || {};
      if (status === "success" && foodMatchResult?.isFoodMatch) {
        setSchedules((prev: any[]) =>
          prev.map((s) =>
            s.scheduleId === scheduleId
              ? {
                  ...s,
                  tasks: s.tasks.map((t: any) =>
                    t.taskId === taskId ? { ...t, isDone: true } : t
                  ),
                }
              : s
          )
        );
      } else if (status !== "success") {
        console.error("⚠️ analyze-food returned non-success:", response.data);
      }
    } catch (err: any) {
      console.error("❌ Upload error:", {
        message: err?.message,
        response: err?.response?.data,
        status: err?.response?.status,
      });
    } finally {
      setUploadingTask(null);
      const input = document.getElementById(
        `upload-${scheduleId}-${taskId}`
      ) as HTMLInputElement | null;
      if (input) input.value = "";
    }
  };

  // ✅ Fetch patient schedules
  useEffect(() => {
    const fetchSchedules = async () => {
      try {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) throw new Error("No user data found in localStorage");

        const user = JSON.parse(storedUser);
        const patientId = user._id || user.id;
        const token = user.token;

        const response = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/patient/get-schedule`,
          { patientId },
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("✅ Raw /get-schedule response:", response.data);
        const apiSchedules = response.data?.schedules || [];
        setSchedules(apiSchedules);
      } catch (error) {
        console.error("❌ Error fetching schedule:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedules();
  }, []);

  // ✅ Utility: schedules for the currently selected day
  const daySchedules = (schedules as any[]).filter(
    (s) => s.day === selectedDay
  );
  const hasTasksForDay = daySchedules.some(
    (s) => (s.tasks?.length || 0) > 0
  );

  // ✅ Mark as done
  const handleMarkDone = async (scheduleId: string, taskId: string) => {
    try {
      setMarkingTask(taskId);

      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      const token = storedUser.token;

      const response = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/patient/done`,
        { scheduleId, taskId },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("✅ Task marked as done:", response.data);

      setSchedules((prev: any[]) =>
        prev.map((schedule) =>
          schedule.scheduleId === scheduleId
            ? {
                ...schedule,
                tasks: schedule.tasks.map((task: any) =>
                  task.taskId === taskId ? { ...task, isDone: true } : task
                ),
              }
            : schedule
        )
      );
    } catch (error) {
      console.error("❌ Error marking task done:", error);
    } finally {
      setMarkingTask(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-muted-foreground">
        Loading schedule...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">My Schedule</h1>
        <p className="text-muted-foreground">
          View and manage your daily health tasks
        </p>
      </div>

      {/* Day Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Select Day
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {daysOfWeek.map((day) => (
              <Button
                key={day}
                variant={selectedDay === day ? "default" : "outline"}
                onClick={() => setSelectedDay(day)}
                className={cn(
                  selectedDay === day && "bg-secondary text-secondary-foreground"
                )}
              >
                {day}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tasks */}
      <Card>
        <CardHeader>
          <CardTitle>{selectedDay}'s Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          {!hasTasksForDay ? (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No tasks scheduled for {selectedDay}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {daySchedules.map((schedule: any) => (
                <div key={schedule.scheduleId} className="space-y-3">
                  {schedule.tasks.map((task: any) => {
                    const requiresUpload = isUploadEnabled(task.taskName);
                    const markDisabled =
                      requiresUpload || task.isDone || markingTask === task.taskId;

                    return (
                      <div
                        key={task.taskId}
                        className="flex items-center justify-between p-4 bg-muted rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <Clock className="w-5 h-5 text-secondary" />
                          <div>
                            <p className="font-semibold">{task.taskName}</p>

                            {/* Description */}
                            <p className="text-sm text-muted-foreground">
                              {task.description || "No description provided"}
                            </p>

                            {/* Time */}
                            {task.time && (
                              <p className="text-xs text-muted-foreground mt-1">
                                Time: {task.time}
                              </p>
                            )}

                            {/* ✅ Food (only when present) */}
                            {Array.isArray(task.food) && task.food.length > 0 && (
                              <p className="text-xs text-muted-foreground mt-1">
                                <span className="font-medium">Food:</span>{" "}
                                {task.food.join(", ")}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            variant={task.isDone ? "secondary" : "default"}
                            disabled={markDisabled}
                            onClick={() =>
                              handleMarkDone(schedule.scheduleId, task.taskId)
                            }
                            className="flex items-center gap-2"
                            title={
                              task.isDone
                                ? "Already completed"
                                : requiresUpload
                                ? "Upload required for this task"
                                : "Mark this task as done"
                            }
                          >
                            {task.isDone ? (
                              <>
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                Done
                              </>
                            ) : requiresUpload ? (
                              "Upload Required"
                            ) : markingTask === task.taskId ? (
                              "Marking..."
                            ) : (
                              "Mark as Done"
                            )}
                          </Button>

                          {/* Upload button (enabled for food/nutrition tasks) */}
                          <input
                            id={`upload-${schedule.scheduleId}-${task.taskId}`}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileChange(
                                schedule.scheduleId,
                                task.taskId,
                                e.target.files?.[0] || undefined
                              )
                            }
                          />
                          <Button
                            variant="outline"
                            disabled={
                              !requiresUpload || uploadingTask === task.taskId
                            }
                            onClick={() =>
                              handleUploadClick(schedule.scheduleId, task.taskId)
                            }
                            className="flex items-center gap-2"
                            title={
                              requiresUpload
                                ? "Upload proof/file"
                                : "Upload available for food/nutrition tasks only"
                            }
                          >
                            {uploadingTask === task.taskId
                              ? "Uploading..."
                              : "Upload"}
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientSchedule;
