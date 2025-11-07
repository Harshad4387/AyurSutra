import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Stethoscope, UserRound } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-accent to-muted p-4">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Welcome to HealthCare Plus
          </h1>
          <p className="text-xl text-muted-foreground">
            Your Complete Healthcare Management System
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                <Stethoscope className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl">Doctor Portal</CardTitle>
              <CardDescription>
                Manage patients, track progress, and provide quality care
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/doctor/login" className="block">
                <Button className="w-full" size="lg">
                  Doctor Login
                </Button>
              </Link>
              <Link to="/doctor/register" className="block">
                <Button variant="outline" className="w-full" size="lg">
                  Doctor Registration
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
                <UserRound className="w-8 h-8 text-secondary-foreground" />
              </div>
              <CardTitle className="text-2xl">Patient Portal</CardTitle>
              <CardDescription>
                Access your health records, schedule appointments, and track wellness
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/patient/login" className="block">
                <Button className="w-full" size="lg" variant="secondary">
                  Patient Login
                </Button>
              </Link>
              <Link to="/patient/register" className="block">
                <Button variant="outline" className="w-full" size="lg">
                  Patient Registration
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          <p>Demo Credentials:</p>
          <p>Doctor: doctor@test.com / 12345</p>
          <p>Patient: patient@test.com / 12345</p>
        </div>
      </div>
    </div>
  );
};

export default Home;