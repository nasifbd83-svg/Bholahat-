
export interface UserProfile {
  name: string;
  phone: string;
  bloodGroup: string;
  age: string;
  donationCount: string;
  lastDonationDate: string;
}

export interface BloodRequest {
  bloodGroup: string;
  description: string;
  hospital: string;
  phone: string;
  timing: string;
  hemoglobin: string;
}

export interface Hospital {
  name: string;
  location: string;
  category: string;
}

export interface Sight {
  name: string;
  location: string;
}

export interface Doctor {
  name: string;
  specialty: string;
  phone: string;
}

export interface FirstAid {
  title: string;
  instruction: string;
  doctor: string;
}
