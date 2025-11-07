import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const SchedulePage = () => {
  const { patientId } = useParams();
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");
  const [time, setTime] = useState("");
  const [tasks, setTasks] = useState({});
  const [loading, setLoading] = useState(false);

  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const token = userData?.token;
  const doctorEmail = userData?.email;

  const handleAddTask = async () => {
    if (!taskName || !time) {
      toast.error("Please enter both time and task name");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/doctor/add-task-for-patient`,
        {
          patientId,
          doctorEmail,
          day: selectedDay,
          taskName,
          description,
          time,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(response.data.message || "Task added successfully!");

      // ✅ Update local state for that day
      const newTasks = { ...tasks };
      const updatedTasks = [
        ...(newTasks[selectedDay] || []),
        { taskName, description, time, day: selectedDay },
      ].sort((a, b) => a.time.localeCompare(b.time));

      newTasks[selectedDay] = updatedTasks;
      setTasks(newTasks);

      // Reset input fields
      setTaskName("");
      setDescription("");
      setTime("");
    } catch (error) {
      console.error("Add Task Error:", error);
      toast.error(error.response?.data?.message || "Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Manage Schedule</h1>
        <p className="text-muted-foreground">
          Create daily task schedules for your patient
        </p>
      </div>

      {/* ✅ Day Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
        {daysOfWeek.map((day) => (
          <Card
            key={day}
            className={`cursor-pointer transition-all hover:shadow-md border-2 ${
              selectedDay === day
                ? "border-primary bg-primary/10"
                : "border-muted"
            }`}
            onClick={() => setSelectedDay(day)}
          >
            <CardContent className="text-center py-3 font-medium">
              {day}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ✅ Add Task Form */}
      <Card className="p-4 space-y-4">
        <CardHeader className="p-0">
          <CardTitle>Add Task for {selectedDay}</CardTitle>
        </CardHeader>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          <Input
            placeholder="Task Name"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
          />
        </div>

        <Input
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <Button onClick={handleAddTask} disabled={loading}>
          {loading ? "Adding..." : "Add Task"}
        </Button>
      </Card>

      {/* ✅ Display tasks for selected day */}
      <Card>
        <CardHeader>
          <CardTitle>Tasks for {selectedDay}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {!tasks[selectedDay] || tasks[selectedDay].length === 0 ? (
            <p className="text-muted-foreground">No tasks for this day yet.</p>
          ) : (
            tasks[selectedDay].map((task, idx) => (
              <div
                key={idx}
                className="border rounded-lg p-3 flex justify-between items-start"
              >
                <div>
                  <p className="font-medium">{task.taskName}</p>
                  {task.description && (
                    <p className="text-sm text-muted-foreground">{task.description}</p>
                  )}
                </div>
                <span className="text-sm font-semibold text-muted-foreground">
                  {task.time}
                </span>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SchedulePage;
