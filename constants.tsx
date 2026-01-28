
import { Hospital, Sight, Doctor, FirstAid } from './types';

export const TELEGRAM_BOT_TOKEN = "8335171021:AAGQ3mOxOD1oWIyfgoY1F0z9uneFyTVy_9g";
export const TELEGRAM_CHAT_ID = "-1003552527012"; // Added -100 prefix common for supergroups

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const HOSPITALS: Hospital[] = [
  { name: 'ভোলাহাট উপজেলা স্বাস্থ্য কমপ্লেক্স', location: 'ভোলাহাট, চাঁপাইনবাবগঞ্জ', category: 'Government' },
  { name: 'চাঁপাইনবাবগঞ্জ সরকারি হাসপাতাল', location: 'চাঁপাইনবাবগঞ্জ সদর', category: 'Government' },
  { name: 'ম্যাক্স হসপিটাল', location: 'চাঁপাইনবাবগঞ্জ', category: 'Private' },
  { name: 'পদ্মা ক্লিনিক', location: 'চাঁপাইনবাবগঞ্জ', category: 'Private' },
  { name: 'রোজ ক্লিনিক', location: 'চাঁপাইনবাবগঞ্জ', category: 'Private' },
  { name: 'প্রয়াস হাসপাতাল', location: 'চাঁপাইনবাবগঞ্জ', category: 'Private' },
  { name: 'ইসলামী হাসপাতাল', location: 'চাঁপাইনবাবগঞ্জ', category: 'Private' },
];

export const SIGHTS: Sight[] = [
  { name: 'কাজী জালালের বাগান', location: 'ভোলাহাট' },
  { name: 'বজ্রাটাকের ঘাট', location: 'ভোলাহাট' },
  { name: 'তাল পল্লী', location: 'ভোলাহাট' },
  { name: 'ছোট সোনামসজিদ', location: 'শিবগঞ্জ' },
  { name: 'তহা খানা', location: 'শিবগঞ্জ' },
  { name: 'রংধনু পার্ক', location: 'চাঁপাইনবাবগঞ্জ' },
  { name: 'জোছনারা পার্ক', location: 'চাঁপাইনবাবগঞ্জ' },
  { name: 'শিশু পার্ক', location: 'চাঁপাইনবাবগঞ্জ সদর' },
];

export const DOCTORS: Doctor[] = [
  { name: 'ডা. মোঃ আব্দুল্লাহ', specialty: 'মেডিসিন', phone: '017XXXXXXXX' },
  { name: 'ডা. ফাতেমা তুজ জোহরা', specialty: 'গাইনী ও স্ত্রী রোগ', phone: '017XXXXXXXX' },
  { name: 'ডা. মোঃ হাসান আলী', specialty: 'শিশু রোগ বিশেষজ্ঞ', phone: '017XXXXXXXX' },
];

export const FIRST_AID: FirstAid[] = [
  { 
    title: 'আগুনে পুড়ে গেলে', 
    instruction: 'প্রচুর ঠাণ্ডা পানি ঢালুন এবং ক্ষত পরিষ্কার রাখুন। কোনো প্রকার ক্রিম বা পেস্ট লাগাবেন না।', 
    doctor: 'ডা. আব্দুল লতিফ' 
  },
  { 
    title: 'রক্তপাত বন্ধ করতে', 
    instruction: 'ক্ষতস্থানে পরিষ্কার কাপড় দিয়ে জোরে চেপে ধরুন এবং ক্ষতটি হৃদপিণ্ডের সমান্তরালের উপরে রাখুন।', 
    doctor: 'ডা. কামরুল হাসান' 
  },
  { 
    title: 'সাপে কাটলে', 
    instruction: 'আক্রান্ত অঙ্গটি নাড়িয়ে না চড়িয়ে স্থির রাখুন এবং দ্রুত নিকটস্থ সরকারি হাসপাতালে যান। ওঝা দেখাবেন না।', 
    doctor: 'ডা. তৌহিদ চৌধুরী' 
  },
];
