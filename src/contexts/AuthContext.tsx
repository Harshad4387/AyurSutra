import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import axios from "axios";

// =====================
// User & Context Types
// =====================
interface User {
  id: string;
  email: string;
  role: "doctor" | "patient";
  name: string;
  token?: string;
}

interface AuthContextType {
  user: User | null;
  login: (
    email: string,
    password: string,
    role: "doctor" | "patient"
  ) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

// =====================
// Context Initialization
// =====================
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// =====================
// AuthProvider Component
// =====================
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // ✅ Load saved user on page reload
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // ✅ Login function (doctor/patient)
  const login = async (
    email: string,
    password: string,
    role: "doctor" | "patient"
  ): Promise<boolean> => {
    try {
      const endpoint =
        role === "doctor"
          ? `${import.meta.env.VITE_BACKEND_URL}/api/auth/doctor/login`
          : `${import.meta.env.VITE_BACKEND_URL}/api/auth/patient/login`;

      const response = await axios.post(
        endpoint,
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      console.log(`✅ ${role} login response:`, response.data);

      const userData: User = {
        id: response.data[role]._id || response.data[role].id,
        email: response.data[role].email,
        role,
        name:
          role === "doctor"
            ? response.data[role].name
            : response.data[role].fullName,
        token: response.data.token,
      };

      // ✅ Save user info in localStorage
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem(`${role}Token`, response.data.token);

      setUser(userData);
      return true;
    } catch (error: any) {
      console.error(`❌ Error logging in ${role}:`, error);
      return false;
    }
  };

  // ✅ Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("doctorToken");
    localStorage.removeItem("patientToken");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// =====================
// Hook for Context Access
// =====================
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
