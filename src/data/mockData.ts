export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  contact: string;
  email: string;
  address: string;
  emergencyContact: string;
  dob: string;
  doctorId: string;
  progress: number;
  doshType: string;
  points: number;
}

export interface Doctor {
  id: string;
  name: string;
  clinicName: string;
  location: string;
  email: string;
  phone: string;
}

export interface Schedule {
  day: string;
  appointments: {
    time: string;
    doctorName: string;
    type: string;
  }[];
}

export interface History {
  date: string;
  doctorName: string;
  treatmentType: string;
  result: string;
}

export interface ProgressData {
  week: string;
  progress: number;
}

export const mockDoctors: Doctor[] = [
  {
    id: 'DOC-001',
    name: 'Dr. Sarah Johnson',
    clinicName: 'HealthCare Plus Clinic',
    location: 'New York, NY',
    email: 'doctor@test.com',
    phone: '+1-555-0100',
  },
];

export const mockPatients: Patient[] = [
  {
    id: 'PTN-2025-0001',
    name: 'John Smith',
    age: 35,
    gender: 'Male',
    contact: '+1-555-0101',
    email: 'patient@test.com',
    address: '123 Main St, New York, NY 10001',
    emergencyContact: '+1-555-0102',
    dob: '1989-05-15',
    doctorId: 'DOC-001',
    progress: 75,
    doshType: 'Vata',
    points: 120,
  },
  {
    id: 'PTN-2025-0002',
    name: 'Emily Davis',
    age: 28,
    gender: 'Female',
    contact: '+1-555-0103',
    email: 'emily.davis@email.com',
    address: '456 Oak Ave, Brooklyn, NY 11201',
    emergencyContact: '+1-555-0104',
    dob: '1996-08-22',
    doctorId: 'DOC-001',
    progress: 85,
    doshType: 'Pitta',
    points: 150,
  },
  {
    id: 'PTN-2025-0003',
    name: 'Michael Brown',
    age: 42,
    gender: 'Male',
    contact: '+1-555-0105',
    email: 'michael.brown@email.com',
    address: '789 Pine Rd, Queens, NY 11375',
    emergencyContact: '+1-555-0106',
    dob: '1982-11-30',
    doctorId: 'DOC-001',
    progress: 60,
    doshType: 'Kapha',
    points: 95,
  },
];

export const mockSchedules: { [key: string]: Schedule } = {
  'PTN-2025-0001': {
    day: 'Monday',
    appointments: [
      { time: '09:00 AM', doctorName: 'Dr. Sarah Johnson', type: 'Consultation' },
      { time: '02:00 PM', doctorName: 'Dr. Sarah Johnson', type: 'Follow-up' },
    ],
  },
};

export const mockHistory: { [key: string]: History[] } = {
  'PTN-2025-0001': [
    {
      date: '2025-01-15',
      doctorName: 'Dr. Sarah Johnson',
      treatmentType: 'Ayurvedic Consultation',
      result: 'Vata Imbalance Detected',
    },
    {
      date: '2025-01-22',
      doctorName: 'Dr. Sarah Johnson',
      treatmentType: 'Herbal Therapy',
      result: 'Improved Balance',
    },
    {
      date: '2025-02-05',
      doctorName: 'Dr. Sarah Johnson',
      treatmentType: 'Dietary Counseling',
      result: 'Positive Progress',
    },
  ],
};

export const mockProgressData: { [key: string]: ProgressData[] } = {
  'PTN-2025-0001': [
    { week: 'Week 1', progress: 20 },
    { week: 'Week 2', progress: 35 },
    { week: 'Week 3', progress: 50 },
    { week: 'Week 4', progress: 65 },
    { week: 'Week 5', progress: 75 },
  ],
  'PTN-2025-0002': [
    { week: 'Week 1', progress: 30 },
    { week: 'Week 2', progress: 45 },
    { week: 'Week 3', progress: 60 },
    { week: 'Week 4', progress: 75 },
    { week: 'Week 5', progress: 85 },
  ],
  'PTN-2025-0003': [
    { week: 'Week 1', progress: 15 },
    { week: 'Week 2', progress: 25 },
    { week: 'Week 3', progress: 40 },
    { week: 'Week 4', progress: 50 },
    { week: 'Week 5', progress: 60 },
  ],
};

export const getDaysOfWeek = () => [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const generatePatientId = (): string => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `PTN-2025-${timestamp.toString().slice(-4)}${random}`;
};
