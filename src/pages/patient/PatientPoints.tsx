import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockProgressData } from '@/data/mockData';
import { Award, TrendingUp } from 'lucide-react';

const PatientPoints = () => {
  const progressData = mockProgressData['PTN-2025-0001'];
  const totalPoints = 120;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Points</h1>
        <p className="text-muted-foreground">Track your wellness progress and achievements</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-2 border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-6 h-6 text-primary" />
              Total Points
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold text-primary">{totalPoints}</p>
            <p className="text-sm text-muted-foreground mt-2">
              Keep up the great work! Earn more points by attending appointments and following treatment plans.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-secondary" />
              Current Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold text-secondary">75%</p>
            <p className="text-sm text-muted-foreground mt-2">
              You're making excellent progress towards your health goals!
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Progress Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="progress"
                stroke="hsl(var(--secondary))"
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--secondary))' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How to Earn Points</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center text-success font-bold">
              +10
            </div>
            <div>
              <p className="font-medium">Attend Scheduled Appointments</p>
              <p className="text-sm text-muted-foreground">Never miss your doctor visits</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center text-success font-bold">
              +15
            </div>
            <div>
              <p className="font-medium">Complete Treatment Plans</p>
              <p className="text-sm text-muted-foreground">Follow prescribed treatments consistently</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center text-success font-bold">
              +5
            </div>
            <div>
              <p className="font-medium">Daily Health Check-ins</p>
              <p className="text-sm text-muted-foreground">Log your daily wellness activities</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientPoints;
