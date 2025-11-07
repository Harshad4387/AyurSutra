import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockDoctors } from '@/data/mockData';
import { Stethoscope, Building2, MapPin, Mail, Phone } from 'lucide-react';

const PatientDoctor = () => {
  const doctor = mockDoctors[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Doctor</h1>
        <p className="text-muted-foreground">Your assigned healthcare provider</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Assigned Doctor</CardTitle>
          <CardDescription>Your primary healthcare provider information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
                <Stethoscope className="w-10 h-10 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{doctor.name}</h2>
                <p className="text-muted-foreground">ID: {doctor.id}</p>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Building2 className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Clinic Name</p>
                  <p className="font-medium">{doctor.clinicName}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">{doctor.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{doctor.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{doctor.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-4 bg-primary/5 rounded-lg">
            <p className="font-medium">📅 Next Appointment</p>
            <p className="text-sm text-muted-foreground">Check your schedule for upcoming appointments</p>
          </div>
          <div className="p-4 bg-primary/5 rounded-lg">
            <p className="font-medium">💊 Treatment Plan</p>
            <p className="text-sm text-muted-foreground">View your current treatment recommendations</p>
          </div>
          <div className="p-4 bg-primary/5 rounded-lg">
            <p className="font-medium">📞 Emergency Contact</p>
            <p className="text-sm text-muted-foreground">Available 24/7 for urgent health concerns</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientDoctor;
