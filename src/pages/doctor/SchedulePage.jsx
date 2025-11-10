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

  // 🔘 Food toggle via radios
  const [isFoodEnabled, setIsFoodEnabled] = useState(false);
  const [foodItems, setFoodItems] = useState([""]); // at least one field when enabled

  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const token = userData?.token;
  const doctorEmail = userData?.email;

  const handleAddFoodField = () => setFoodItems((prev) => [...prev, ""]);
  const handleRemoveFoodField = (index) =>
    setFoodItems((prev) => prev.filter((_, i) => i !== index));
  const handleFoodChange = (index, value) =>
    setFoodItems((prev) => prev.map((f, i) => (i === index ? value : f)));

  const handleFoodToggle = (value) => {
    const enabled = value === "yes";
    setIsFoodEnabled(enabled);
    if (enabled && foodItems.length === 0) setFoodItems([""]);
    if (!enabled) setFoodItems([""]); // reset when turning off
  };

  const handleAddTask = async () => {
    if (!taskName || !time) {
      toast.error("Please enter both time and task name");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        patientId,
        doctorEmail,
        day: selectedDay,
        taskName,
        description,
        time,
      };

      if (isFoodEnabled) {
        const cleanFood = foodItems.map((f) => f.trim()).filter((f) => f.length > 0);
        payload.food = cleanFood;
      }

      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/doctor/add-task-for-patient`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("✅ Add-task response:", response.data);
      toast.success(response.data.message || "Task added successfully!");

      // Use backend's authoritative task & scheduleId
      const addedTask = response.data?.task || {};
      const scheduleIdFromApi = response.data?.scheduleId;

      const newTasks = { ...tasks };
      const updatedTasks = [
        ...(newTasks[selectedDay] || []),
        {
          taskId: addedTask._id,
          scheduleId: scheduleIdFromApi,
          taskName: addedTask.taskName ?? taskName,
          description: addedTask.description ?? description,
          time: addedTask.time ?? time,
          day: selectedDay,
          food: Array.isArray(addedTask.food) ? addedTask.food : (payload.food || []),
        },
      ].sort((a, b) => String(a.time).localeCompare(String(b.time)));

      newTasks[selectedDay] = updatedTasks;
      setTasks(newTasks);

      // Reset input fields
      setTaskName("");
      setDescription("");
      setTime("");
      setIsFoodEnabled(false);
      setFoodItems([""]);
    } catch (error) {
      console.error("Add Task Error:", error);
      toast.error(error?.response?.data?.message || "Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Manage Schedule</h1>
        <p className="text-muted-foreground">Create daily task schedules for your patient</p>
      </div>

      {/* ✅ Day Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
        {daysOfWeek.map((day) => (
          <Card
            key={day}
            className={`cursor-pointer transition-all hover:shadow-md border-2 ${
              selectedDay === day ? "border-primary bg-primary/10" : "border-muted"
            }`}
            onClick={() => setSelectedDay(day)}
          >
            <CardContent className="text-center py-3 font-medium">{day}</CardContent>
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

        {/* 🔘 Food radio beside Add Task */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Food</span>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="foodToggle"
                  value="no"
                  checked={!isFoodEnabled}
                  onChange={() => handleFoodToggle("no")}
                />
                <span className="text-sm">No</span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="foodToggle"
                  value="yes"
                  checked={isFoodEnabled}
                  onChange={() => handleFoodToggle("yes")}
                />
                <span className="text-sm">Yes</span>
              </label>
            </div>
          </div>

          <Button onClick={handleAddTask} disabled={loading}>
            {loading ? "Adding..." : "Add Task"}
          </Button>
        </div>

        {/* 🍽️ Dynamic Food inputs */}
        {isFoodEnabled && (
          <div className="space-y-2">
            {foodItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <Input
                  placeholder={`Food ${idx + 1}`}
                  value={item}
                  onChange={(e) => handleFoodChange(idx, e.target.value)}
                />
                {foodItems.length > 1 && (
                  <Button type="button" variant="outline" onClick={() => handleRemoveFoodField(idx)}>
                    −
                  </Button>
                )}
                {idx === foodItems.length - 1 && (
                  <Button type="button" variant="outline" onClick={handleAddFoodField}>
                    +
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}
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
              <div key={idx} className="border rounded-lg p-3 flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <p className="font-medium">{task.taskName}</p>
                  {task.description && (
                    <p className="text-sm text-muted-foreground">{task.description}</p>
                  )}
                  {Array.isArray(task.food) && task.food.length > 0 && (
                    <p className="text-xs text-muted-foreground">Food: {task.food.join(", ")}</p>
                  )}
                </div>
                <span className="text-sm font-semibold text-muted-foreground">{task.time}</span>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SchedulePage;
