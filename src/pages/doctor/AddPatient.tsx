import { useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const AddPatient = () => {
  const [searchEmail, setSearchEmail] = useState("");
  const [patientData, setPatientData] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);

  // ✅ Get doctor info from localStorage
  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const doctorEmail = userData?.email;
  const token = userData?.token;

  // ==========================
  // FETCH PATIENT DETAILS
  // ==========================
  const handleFetchPatient = async () => {
    if (!searchEmail) {
      toast.error("Please enter a patient email");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/doctor/get-patient-details-by-email`,
        { email: searchEmail },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPatientData(response.data.patient);
      toast.success("Patient data fetched successfully!");
    } catch (error: any) {
      console.error("Fetch error:", error);
      toast.error(
        error.response?.data?.message || "Patient not found or server error"
      );
      setPatientData(null);
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // ADD PATIENT TO DOCTOR
  // ==========================
  const handleAddPatient = async () => {
    if (!searchEmail || !doctorEmail) {
      toast.error("Missing doctor or patient email!");
      return;
    }

    try {
      setAdding(true);
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/doctor/add-patient-to-doctor`,
        {
          doctorEmail: doctorEmail,
          patientEmail: searchEmail,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(response.data.message || "Patient added successfully!");
    } catch (error: any) {
      console.error("Add patient error:", error);
      toast.error(
        error.response?.data?.message || "Error adding patient to doctor"
      );
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-3xl font-bold">Assign Patient</h1>
        <p className="text-muted-foreground">
          Enter patient’s email to fetch and assign them to you
        </p>
      </div>

      {/* SEARCH BOX */}
      <Card>
        <CardHeader>
          <CardTitle>Search Patient</CardTitle>
          <CardDescription>Enter patient’s email address below</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              type="email"
              placeholder="Enter patient email"
              value={searchEmail}
              onChange={(e) => setSearchEmail(e.target.value)}
              required
            />
            <Button onClick={handleFetchPatient} disabled={loading}>
              {loading ? "Fetching..." : "Fetch"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* DISPLAY PATIENT INFO */}
      {patientData && (
        <Card>
          <CardHeader>
            <CardTitle>Patient Information</CardTitle>
            <CardDescription>
              Details fetched from the database
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>
              <strong>Name:</strong> {patientData.fullName}
            </p>
            <p>
              <strong>Email:</strong> {patientData.email}
            </p>
            <p>
              <strong>Gender:</strong> {patientData.gender}
            </p>
            <p>
              <strong>Age:</strong> {patientData.age}
            </p>
            <p>
              <strong>DOB:</strong> {patientData.dob}
            </p>
            <p>
              <strong>Phone:</strong> {patientData.phone}
            </p>
            <p>
              <strong>Address:</strong> {patientData.address}
            </p>
            <p>
              <strong>Emergency Contact:</strong>{" "}
              {patientData.emergencyContact || "N/A"}
            </p>

            {/* ✅ ADD PATIENT BUTTON */}
            <div className="pt-4">
              <Button
                onClick={handleAddPatient}
                className="w-full"
                disabled={adding}
              >
                {adding ? "Adding..." : "Add Patient"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AddPatient;
