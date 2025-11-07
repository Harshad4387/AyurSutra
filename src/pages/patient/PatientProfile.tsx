import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockPatients } from '@/data/mockData';
import { User, Mail, Phone, MapPin, Calendar, Heart } from 'lucide-react';

const PatientProfile = () => {
  const patient = mockPatients[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">Your personal health information</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Your registered details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center text-3xl font-bold text-secondary-foreground">
                {patient.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-2xl font-bold">{patient.name}</h2>
                <p className="text-muted-foreground">Patient ID: {patient.id}</p>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <User className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Gender & Age</p>
                  <p className="font-medium">{patient.gender}, {patient.age} years</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Calendar className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Date of Birth</p>
                  <p className="font-medium">{patient.dob}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Phone className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Contact Number</p>
                  <p className="font-medium">{patient.contact}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Mail className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Email Address</p>
                  <p className="font-medium">{patient.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <MapPin className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium">{patient.address}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Phone className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Emergency Contact</p>
                  <p className="font-medium">{patient.emergencyContact}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Heart className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Dosh Type</p>
                  <p className="font-medium">{patient.doshType}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientProfile;
