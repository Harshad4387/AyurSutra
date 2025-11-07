import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Eye, Calendar } from "lucide-react";

const DoctorHome = () => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // ✅ Get doctor data from localStorage
  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const doctorEmail = userData?.email;
  const token = userData?.token;

  useEffect(() => {
    const fetchPatients = async () => {
      if (!doctorEmail) {
        console.error("Doctor email not found in localStorage");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/doctor/get-my-patients`,
          { email: doctorEmail },
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = response.data;

        if (data.status === "success") {
          setPatients(data.patients || []);
        } else {
          console.error("Error:", data.message);
          setPatients([]);
        }
      } catch (error) {
        console.error("Fetch Patients Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, [doctorEmail, token]);

  const handleViewDetails = (patient) => {
    setSelectedPatient(patient);
    setDialogOpen(true);
  };

  const handleSchedule = (patientId) => {
    navigate(`/doctor/schedule/${patientId}`);
  };

  if (loading) {
    return <p className="text-center text-muted-foreground mt-10">Loading patients...</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Patients</h1>
        <p className="text-muted-foreground">View and manage your patient list</p>
      </div>

      {patients.length === 0 ? (
        <p className="text-muted-foreground text-center mt-10">No patients assigned yet.</p>
      ) : (
        <div className="grid gap-4">
          {patients.map((patient) => (
            <Card key={patient._id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{patient.fullName}</CardTitle>
                    <CardDescription>Email: {patient.email}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleViewDetails(patient)}
                      variant="outline"
                      size="sm"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button
                      onClick={() => handleSchedule(patient._id)}
                      variant="default"
                      size="sm"
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Age</p>
                    <p className="font-medium">{patient.age}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Gender</p>
                    <p className="font-medium">{patient.gender}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Contact</p>
                    <p className="font-medium">{patient.phoneNumber}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Dosh</p>
                    <p className="font-medium">{patient.dosh}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Patient Details</DialogTitle>
            <DialogDescription>Complete information about the patient</DialogDescription>
          </DialogHeader>
          {selectedPatient && (
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Full Name</p>
                  <p className="font-medium">{selectedPatient.fullName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Age</p>
                  <p className="font-medium">{selectedPatient.age}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Gender</p>
                  <p className="font-medium">{selectedPatient.gender}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{selectedPatient.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{selectedPatient.phoneNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Dosh</p>
                  <p className="font-medium">{selectedPatient.dosh}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DoctorHome;
