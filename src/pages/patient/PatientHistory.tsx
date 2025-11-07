import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockHistory } from '@/data/mockData';
import { History } from 'lucide-react';

const PatientHistory = () => {
  const history = mockHistory['PTN-2025-0001'] || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My History</h1>
        <p className="text-muted-foreground">View your past treatment records</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5" />
            Treatment History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Treatment Type</TableHead>
                  <TableHead>Result</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((record, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{record.date}</TableCell>
                    <TableCell>{record.doctorName}</TableCell>
                    <TableCell>{record.treatmentType}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-full bg-success/10 px-3 py-1 text-sm font-medium text-success">
                        {record.result}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Treatment Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {history.map((record, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-secondary" />
                  {index !== history.length - 1 && <div className="w-0.5 h-full bg-border my-2" />}
                </div>
                <div className="flex-1 pb-8">
                  <p className="text-sm text-muted-foreground">{record.date}</p>
                  <p className="font-semibold">{record.treatmentType}</p>
                  <p className="text-sm text-muted-foreground">with {record.doctorName}</p>
                  <p className="text-sm mt-2">Result: <span className="text-success">{record.result}</span></p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientHistory;
