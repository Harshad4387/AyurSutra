import { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  MapPin,
  Mail,
  Phone,
  Building2,
  Users,
  Briefcase,
  Loader2,
} from "lucide-react";

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
    <div className="text-primary w-5 h-5">{icon}</div>
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-medium">{value || "N/A"}</p>
    </div>
  </div>
);

const DoctorProfile = () => {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const email = userData?.email;
  const token = userData?.token;

  useEffect(() => {
    const fetchDoctor = async () => {
      if (!email) {
        setError("Doctor email not found in local storage");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        // ✅ Use GET instead of POST
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/doctor/get-my-profile`,
          {
            params: { email },
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const doctorData = response.data?.doctor;
        if (!doctorData) {
          throw new Error("Doctor data not found in response");
        }

        setDoctor(doctorData);
      } catch (err) {
        console.error("Error fetching doctor profile:", err);
        setError("Failed to load doctor details");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [email, token]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-primary">
        <Loader2 className="animate-spin w-8 h-8" />
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <p className="text-center text-red-500 mt-10">
        {error || "No doctor data found"}
      </p>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-8">
      <div>
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">Your professional information</p>
      </div>

      {/* Doctor Info */}
      <Card className="shadow-md border border-border/40">
        <CardHeader>
          <CardTitle>Doctor Information</CardTitle>
          <CardDescription>Your registered details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Avatar + Basic Info */}
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-3xl font-bold text-primary-foreground">
                {doctor.fullName?.charAt(0)?.toUpperCase() || "D"}
              </div>
              <div>
                <h2 className="text-2xl font-bold">{doctor.fullName}</h2>
                <p className="text-muted-foreground">
                  {doctor.specialization || "General Physician"}
                </p>
              </div>
            </div>

            {/* Info Rows */}
            <div className="grid gap-6 md:grid-cols-2">
              <InfoRow
                icon={<Building2 />}
                label="Clinic Name"
                value={doctor.clinicName}
              />
              <InfoRow
                icon={<MapPin />}
                label="Location"
                value={doctor.location}
              />
              <InfoRow icon={<Mail />} label="Email" value={doctor.email} />
              <InfoRow icon={<Phone />} label="Phone" value={doctor.phone} />
              <InfoRow
                icon={<Briefcase />}
                label="Experience"
                value={
                  doctor.experience ? `${doctor.experience} years` : "N/A"
                }
              />
              <InfoRow
                icon={<Users />}
                label="Patients"
                value={doctor.patients?.length || 0}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Associated Patients */}
      {doctor.patients && doctor.patients.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Associated Patients</CardTitle>
            <CardDescription>
              List of your registered patients
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {doctor.patients.map((p, index) => (
                <li
                  key={index}
                  className="p-3 rounded-lg border border-border/30 flex justify-between items-center hover:bg-muted transition"
                >
                  <div>
                    <p className="font-semibold">{p.fullName}</p>
                    <p className="text-sm text-muted-foreground">{p.email}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {p.phoneNumber || "—"}
                  </p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default DoctorProfile;
