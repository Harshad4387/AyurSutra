import { useState } from 'react';
import axios from 'axios';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Upload, FileCheck } from 'lucide-react';
import { toast } from 'sonner';

const PatientHome = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!uploadedFile) {
      toast.error('Please upload an image first');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      // ✅ Retrieve patient data from local storage
      const storedUser = localStorage.getItem('user');
      if (!storedUser) {
        throw new Error('User not found in local storage');
      }

      const user = JSON.parse(storedUser);
      const patientId = user?.id;
      if (!patientId) {
        throw new Error('Patient ID missing');
      }

      // ✅ Prepare form data
      const formData = new FormData();
      formData.append('file', uploadedFile);
      formData.append('patientId', patientId); // 🔥 Attach patient ID

      // ✅ Backend URL from environment variable
      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      if (!backendUrl) {
        throw new Error('Backend URL not found. Check your .env file.');
      }

      // ✅ Send request to backend
      const response = await axios.post(
        `${backendUrl}/api/patient/detect/analyze-tongue`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      console.log('✅ Analysis Response:', response.data);

      if (response.data.status === 'success') {
        setResult(response.data);
        toast.success('Analysis complete!');
      } else {
        throw new Error(response.data.message || 'Analysis failed');
      }
    } catch (error: any) {
      console.error('❌ Analysis error:', error);
      toast.error(error.response?.data?.message || error.message || 'Server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dosh Detection</h1>
        <p className="text-muted-foreground">
          Upload an image for Ayurvedic dosh analysis
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Image</CardTitle>
          <CardDescription>
            Upload a photo for dosh detection analysis
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="image">Select Image File</Label>
            <div className="flex gap-4">
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="flex-1"
              />
              <Button onClick={handleAnalyze} disabled={!uploadedFile || loading}>
                {loading ? (
                  <span>Analyzing...</span>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" /> Analyze
                  </>
                )}
              </Button>
            </div>
          </div>

          {uploadedFile && (
            <div className="p-4 bg-muted rounded-lg flex items-center gap-3">
              <FileCheck className="w-5 h-5 text-success" />
              <div>
                <p className="font-medium">File uploaded</p>
                <p className="text-sm text-muted-foreground">
                  {uploadedFile.name}
                </p>
              </div>
            </div>
          )}

          {result && result.status === 'success' && (
            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle>Analysis Result</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Detected Condition:
                  </p>
                  <p className="text-3xl font-bold text-primary">
                    {result.prediction}
                  </p>
                  <p className="text-sm text-muted-foreground mt-4">
                    Confidence:{' '}
                    <strong>{(result.confidence * 100).toFixed(2)}%</strong>
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {result.message}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {result && result.status === 'error' && (
            <div className="text-red-500 text-center">
              <p>{result.message}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientHome;
