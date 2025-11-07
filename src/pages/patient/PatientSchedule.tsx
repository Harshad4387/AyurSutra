import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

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
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [markingTask, setMarkingTask] = useState(null);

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

        console.log("✅ Fetched schedules:", response.data);
        setSchedules(response.data);
      } catch (error) {
        console.error("❌ Error fetching schedule:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedules();
  }, []);

  // ✅ Filter tasks for selected day
  const tasksForSelectedDay =
    schedules.find((schedule) => schedule.day === selectedDay)?.tasks || [];

  // ✅ Handle mark as done (send both scheduleId and taskId)
  const handleMarkDone = async (scheduleId, taskId) => {
    try {
      setMarkingTask(taskId);

      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      const token = storedUser.token;

      // ✅ Send both scheduleId and taskId to backend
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

      // ✅ Update that specific task inside that schedule
      setSchedules((prev) =>
        prev.map((schedule) =>
          schedule._id === scheduleId
            ? {
                ...schedule,
                tasks: schedule.tasks.map((task) =>
                  task._id === taskId ? { ...task, isDone: true } : task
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
          {tasksForSelectedDay.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No tasks scheduled for {selectedDay}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {schedules
                .filter((s) => s.day === selectedDay)
                .map((schedule) =>
                  schedule.tasks.map((task) => (
                    <div
                      key={task._id}
                      className="flex items-center justify-between p-4 bg-muted rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-secondary" />
                        <div>
                          <p className="font-semibold">{task.taskName}</p>
                          <p className="text-sm text-muted-foreground">
                            {task.description || "No description provided"}
                          </p>
                          {task.time && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Time: {task.time}
                            </p>
                          )}
                        </div>
                      </div>

                      <Button
                        variant={task.isDone ? "secondary" : "default"}
                        disabled={task.isDone || markingTask === task._id}
                        onClick={() => handleMarkDone(schedule._id, task._id)}
                        className="flex items-center gap-2"
                      >
                        {task.isDone ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            Done
                          </>
                        ) : markingTask === task._id ? (
                          "Marking..."
                        ) : (
                          "Mark as Done"
                        )}
                      </Button>
                    </div>
                  ))
                )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientSchedule;



