import { axiosInstance } from "../../lib/axiosInstance";
import { Button } from "@/components/ui/button";

const TestApi = () => {
  const handleTest = async () => {
    try {
      const res = await axiosInstance.get("/test");
      console.log("✅ API Connected:", res.data);
    } catch (err) {
      console.error("❌ API Connection Failed:", err);
    }
  };

  return <Button onClick={handleTest}>Test API</Button>;
};

export default TestApi;
