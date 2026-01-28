
import React, { useState, useEffect } from 'react';
import { UserProfile, BloodRequest } from './types';
import { 
  TELEGRAM_BOT_TOKEN, 
  TELEGRAM_CHAT_ID, 
  BLOOD_GROUPS, 
  HOSPITALS, 
  SIGHTS, 
  DOCTORS, 
  FIRST_AID 
} from './constants';

// --- Helper Functions ---
const sendToTelegram = async (message: string) => {
  try {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML',
      }),
    });
    return response.ok;
  } catch (error) {
    console.error('Telegram error:', error);
    return false;
  }
};

// --- Sub-components ---

const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center text-white px-6 text-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 transition-transform duration-[4000ms] scale-110"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=1000")' }}
      ></div>
      <div className="absolute inset-0 bg-red-900/60 backdrop-blur-[2px] z-10"></div>

      <div className="relative z-20 flex flex-col items-center">
        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(255,255,255,0.4)] animate-pulse">
          <span className="text-red-600 text-5xl">❤️</span>
        </div>
        <h1 className="text-3xl font-bold mb-4 animate-fade-in drop-shadow-lg">
          ভোলাহাট মানবসেবা সংগঠনে আপনাকে স্বাগতম
        </h1>
        <p className="text-lg opacity-90 animate-fade-in delay-500 max-w-xs drop-shadow-md">
          ভোলাহাট মানবসেবা সংগঠন একটি অরাজনৈতিক, অলাভজনক সংগঠন
        </p>
        <div className="mt-12 flex space-x-2">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        </div>
      </div>
    </div>
  );
};

const LoginScreen: React.FC<{ onLogin: (user: UserProfile) => void }> = ({ onLogin }) => {
  const [formData, setFormData] = useState<UserProfile>({
    name: '',
    phone: '',
    bloodGroup: 'A+',
    age: '',
    donationCount: '0',
    lastDonationDate: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `🔔 <b>নতুন মেম্বার যুক্ত হয়েছে!</b>\n\n👤 নাম: ${formData.name}\n📞 ফোন: ${formData.phone}\n🩸 রক্তের গ্রুপ: ${formData.bloodGroup}\n🎂 বয়স: ${formData.age}\n💉 কতবার রক্ত দিয়েছে: ${formData.donationCount}\n📅 শেষ রক্তদানের তারিখ: ${formData.lastDonationDate}`;
    await sendToTelegram(msg);
    localStorage.setItem('bmss_user', JSON.stringify(formData));
    onLogin(formData);
  };

  return (
    <div className="min-h-screen relative p-6 pb-20 overflow-y-auto flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000")' }}
      ></div>
      <div className="fixed inset-0 bg-white/70 backdrop-blur-sm z-10"></div>

      <div className="relative z-20 w-full max-w-md bg-white/80 p-8 rounded-3xl shadow-2xl border border-white/50 backdrop-blur-md">
        <h2 className="text-2xl font-bold text-red-600 mb-6 flex items-center justify-center">
          📝 আপনার তথ্য দিন
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">নাম</label>
            <input 
              required
              type="text" 
              className="mt-1 block w-full rounded-xl border-gray-200 shadow-sm focus:border-red-500 focus:ring-red-500 p-3 border bg-white/50"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">ফোন নাম্বার</label>
            <input 
              required
              type="tel" 
              className="mt-1 block w-full rounded-xl border-gray-200 shadow-sm focus:border-red-500 focus:ring-red-500 p-3 border bg-white/50"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">রক্তের গ্রুপ</label>
              <select 
                className="mt-1 block w-full rounded-xl border-gray-200 shadow-sm focus:border-red-500 focus:ring-red-500 p-3 border bg-white/50"
                value={formData.bloodGroup}
                onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})}
              >
                {BLOOD_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">বয়স</label>
              <input 
                type="number" 
                className="mt-1 block w-full rounded-xl border-gray-200 shadow-sm focus:border-red-500 focus:ring-red-500 p-3 border bg-white/50"
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">রক্ত দিয়েছেন</label>
              <input 
                type="number" 
                className="mt-1 block w-full rounded-xl border-gray-200 shadow-sm focus:border-red-500 focus:ring-red-500 p-3 border bg-white/50"
                value={formData.donationCount}
                onChange={(e) => setFormData({...formData, donationCount: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">শেষ রক্তদান</label>
              <input 
                type="date" 
                className="mt-1 block w-full rounded-xl border-gray-200 shadow-sm focus:border-red-500 focus:ring-red-500 p-3 border bg-white/50 text-xs"
                value={formData.lastDonationDate}
                onChange={(e) => setFormData({...formData, lastDonationDate: e.target.value})}
              />
            </div>
          </div>
          <button 
            type="submit" 
            className="w-full bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-red-700 transition active:scale-95 mt-4"
          >
            সামনে এগিয়ে যান ➔
          </button>
        </form>
      </div>
    </div>
  );
};

const HomePage: React.FC<{ onViewList: (type: string) => void }> = ({ onViewList }) => {
  const menuItems = [
    { label: 'ডাক্তার', emoji: '👨‍⚕️', color: 'bg-white/90 text-blue-700 border-blue-200', type: 'doctors' },
    { label: 'হাসপাতাল', emoji: '🏥', color: 'bg-white/90 text-green-700 border-green-200', type: 'hospitals' },
    { label: 'এম্বুলেন্স', emoji: '🚑', color: 'bg-white/90 text-yellow-700 border-yellow-200', type: 'ambulance' },
    { label: 'রক্তদাতা', emoji: '🩸', color: 'bg-white/90 text-red-700 border-red-200', type: 'donors' },
    { label: 'ফায়ার সার্ভিস', emoji: '🚒', color: 'bg-white/90 text-orange-700 border-orange-200', type: 'fire' },
    { label: 'দর্শনীয় স্থান', emoji: '🏛️', color: 'bg-white/90 text-purple-700 border-purple-200', type: 'sights' },
  ];

  return (
    <div className="p-4 grid grid-cols-2 gap-4">
      {menuItems.map((item) => (
        <button
          key={item.label}
          onClick={() => onViewList(item.type)}
          className={`${item.color} p-6 rounded-3xl flex flex-col items-center justify-center shadow-md hover:shadow-xl transition-all active:scale-95 border backdrop-blur-sm`}
        >
          <span className="text-4xl mb-2 drop-shadow-sm">{item.emoji}</span>
          <span className="font-bold text-center text-sm leading-tight">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

const ListView: React.FC<{ type: string; onBack: () => void }> = ({ type, onBack }) => {
  const renderContent = () => {
    switch (type) {
      case 'doctors':
        return DOCTORS.map((d, i) => (
          <div key={i} className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-sm mb-3 flex items-center justify-between border-l-4 border-blue-500">
            <div>
              <p className="font-bold text-gray-800">{d.name}</p>
              <p className="text-sm text-gray-500">{d.specialty}</p>
            </div>
            <a href={`tel:${d.phone}`} className="bg-blue-500 text-white p-3 rounded-full shadow-md active:scale-90 transition">📞</a>
          </div>
        ));
      case 'hospitals':
        return HOSPITALS.map((h, i) => (
          <div key={i} className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-sm mb-3 flex items-center justify-between border-l-4 border-green-500">
            <div>
              <p className="font-bold text-gray-800">{h.name}</p>
              <p className="text-xs text-gray-500">{h.location}</p>
            </div>
            <button className="text-green-600 text-xs font-bold border border-green-200 px-3 py-2 rounded-xl bg-green-50">ম্যাপ</button>
          </div>
        ));
      case 'sights':
        return SIGHTS.map((s, i) => (
          <div key={i} className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-sm mb-3 border-l-4 border-purple-500">
            <p className="font-bold text-gray-800">{s.name}</p>
            <p className="text-xs text-gray-500">{s.location}</p>
          </div>
        ));
      case 'ambulance':
        return (
          <div className="text-center p-8 bg-white/90 backdrop-blur-sm rounded-3xl border border-yellow-100 shadow-xl">
            <span className="text-6xl mb-4 block animate-bounce">🚑</span>
            <p className="font-bold mb-6 text-gray-700">জরুরী এম্বুলেন্স এর জন্য কল করুন:</p>
            <a href="tel:017XXXXXXXX" className="bg-yellow-500 text-white px-6 py-4 rounded-2xl font-bold block mb-3 shadow-lg hover:bg-yellow-600 transition">কল করুন ১</a>
            <a href="tel:017YYYYYYYY" className="bg-yellow-600 text-white px-6 py-4 rounded-2xl font-bold block shadow-lg hover:bg-yellow-700 transition">কল করুন ২</a>
          </div>
        );
      case 'donors':
        return (
          <div className="text-center p-8 bg-white/90 backdrop-blur-sm rounded-3xl">
            <p className="text-red-600 font-bold mb-4">রক্তদাতার তালিকার কাজ চলছে...</p>
            <div className="animate-spin inline-block text-5xl">🩸</div>
          </div>
        );
      case 'fire':
        return (
          <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl border border-orange-100 shadow-xl">
            <h3 className="font-bold text-orange-800 mb-2 text-lg">ভোলাহাট ফায়ার সার্ভিস</h3>
            <p className="text-sm mb-6 text-gray-600">যেকোনো অগ্নি দুর্ঘটনায় সরাসরি যোগাযোগ করুন:</p>
            <a href="tel:999" className="bg-orange-600 text-white px-8 py-5 rounded-2xl font-bold block text-center shadow-xl active:scale-95 transition">কল করুন (999)</a>
          </div>
        );
      default:
        return <p>Loading...</p>;
    }
  };

  return (
    <div className="p-4">
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="mr-4 p-3 bg-white/80 rounded-full shadow-md text-xl">⬅️</button>
        <h2 className="text-xl font-bold text-gray-800 bg-white/60 px-4 py-1 rounded-full backdrop-blur-md">
          {type === 'sights' ? 'দর্শনীয় স্থান' : type === 'donors' ? 'রক্তদাতা' : type === 'hospitals' ? 'হাসপাতাল' : type === 'doctors' ? 'ডাক্তার' : type === 'ambulance' ? 'এম্বুলেন্স' : 'ফায়ার সার্ভিস'}
        </h2>
      </div>
      <div className="pb-20">
        {renderContent()}
      </div>
    </div>
  );
};

const SohayotaPage: React.FC = () => {
  const [showBloodForm, setShowBloodForm] = useState(false);
  const [form, setForm] = useState<BloodRequest>({
    bloodGroup: 'A+',
    description: '',
    hospital: '',
    phone: '',
    timing: '',
    hemoglobin: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `⚠️ <b>রক্তের আবেদন!</b>\n\n🩸 গ্রুপ: ${form.bloodGroup}\n🏥 হাসপাতাল: ${form.hospital}\n📅 কখন লাগবে: ${form.timing}\n📉 হিমোগ্লোবিন: ${form.hemoglobin}\n📞 যোগাযোগ: ${form.phone}\n📝 বিবরণ: ${form.description}`;
    const ok = await sendToTelegram(msg);
    if (ok) {
      alert('আবেদনটি সফলভাবে পাঠানো হয়েছে!');
      setShowBloodForm(false);
    }
  };

  return (
    <div className="p-4 pb-20">
      <button 
        onClick={() => setShowBloodForm(true)}
        className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-6 rounded-3xl shadow-2xl font-bold text-xl mb-8 flex items-center justify-center animate-pulse border-b-4 border-red-800"
      >
        🩸 রক্তের জন্য আবেদন করুন
      </button>

      {showBloodForm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-red-600">রক্তের আবেদন</h3>
              <button onClick={() => setShowBloodForm(false)} className="text-3xl text-gray-400 hover:text-gray-600 transition">✖️</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-sm font-bold text-gray-600 mb-[-12px] ml-1">রক্তের গ্রুপ</label>
              <select 
                className="w-full p-4 border rounded-2xl bg-gray-50 focus:ring-2 focus:ring-red-500 outline-none" 
                value={form.bloodGroup}
                onChange={(e) => setForm({...form, bloodGroup: e.target.value})}
              >
                {BLOOD_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              <input 
                placeholder="কোন হাসপাতালে লাগবে?" 
                className="w-full p-4 border rounded-2xl bg-gray-50"
                value={form.hospital}
                onChange={(e) => setForm({...form, hospital: e.target.value})}
              />
              <input 
                placeholder="ফোন নাম্বার" 
                className="w-full p-4 border rounded-2xl bg-gray-50"
                value={form.phone}
                onChange={(e) => setForm({...form, phone: e.target.value})}
              />
              <input 
                placeholder="কখন লাগবে?" 
                className="w-full p-4 border rounded-2xl bg-gray-50"
                value={form.timing}
                onChange={(e) => setForm({...form, timing: e.target.value})}
              />
              <input 
                placeholder="হিমোগ্লোবিন কত?" 
                className="w-full p-4 border rounded-2xl bg-gray-50"
                value={form.hemoglobin}
                onChange={(e) => setForm({...form, hemoglobin: e.target.value})}
              />
              <textarea 
                placeholder="অতিরিক্ত বিবরণ" 
                className="w-full p-4 border rounded-2xl bg-gray-50 h-24"
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
              />
              <button type="submit" className="w-full bg-red-600 text-white py-5 rounded-2xl font-bold shadow-xl hover:bg-red-700 active:scale-95 transition">আবেদন পাঠান</button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm mb-4">
        <h3 className="font-bold text-lg mb-4 flex items-center text-gray-800">
          🩹 প্রাথমিক চিকিৎসার নির্দেশিকা
        </h3>
        <div className="space-y-4">
          {FIRST_AID.map((item, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border-l-4 border-red-500 shadow-md">
              <h4 className="font-bold text-red-600 mb-1">{item.title}</h4>
              <p className="text-sm text-gray-600 mb-3 leading-relaxed">{item.instruction}</p>
              <div className="flex items-center justify-end">
                <span className="text-[10px] bg-blue-50 text-blue-600 font-bold px-2 py-1 rounded-full border border-blue-100 italic">
                  সাজেশন: {item.doctor}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const BMSSPage: React.FC = () => {
  const activities = [
    { name: 'রক্তদান', emoji: '🩸' },
    { name: 'রক্তের গ্রুপ নির্ণয় ক্যাম্পেইন', emoji: '🔬' },
    { name: 'শীতবস্ত্র বিতরণ', emoji: '🧥' },
    { name: 'মানবতার দেওয়াল', emoji: '🧱' },
    { name: 'অসহায় মানুষকে সাহায্য', emoji: '🤝' },
  ];

  return (
    <div className="p-4 pb-20">
      <div className="relative overflow-hidden rounded-[2rem] mb-8 shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800")' }}
        ></div>
        <div className="absolute inset-0 bg-red-700/70 backdrop-blur-[1px]"></div>
        <div className="relative p-10 text-center text-white">
          <h2 className="text-3xl font-extrabold mb-2 tracking-tight">BMSS</h2>
          <p className="text-sm font-medium opacity-90 italic">আমাদের লক্ষ্য মানব সেবা</p>
        </div>
      </div>

      <h3 className="font-bold text-lg mb-4 px-2 text-gray-800">সংগঠনটির কার্যক্রম</h3>
      <div className="space-y-3 mb-8">
        {activities.map((a, i) => (
          <div key={i} className="bg-white/90 backdrop-blur-md p-5 rounded-2xl flex items-center space-x-4 shadow-sm border border-white hover:shadow-md transition">
            <span className="text-3xl drop-shadow-sm">{a.emoji}</span>
            <span className="font-bold text-gray-700">{a.name}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <a href="https://www.facebook.com/Bmss24" target="_blank" className="bg-blue-600 text-white p-5 rounded-3xl flex flex-col items-center justify-center font-bold shadow-lg hover:bg-blue-700 active:scale-95 transition">
          <span className="text-3xl mb-1">📘</span>
          <span className="text-xs opacity-80 mb-1">Facebook</span>
          পেজ
        </a>
        <a href="https://facebook.com/groups/419491437841078/" target="_blank" className="bg-blue-800 text-white p-5 rounded-3xl flex flex-col items-center justify-center font-bold shadow-lg hover:bg-blue-900 active:scale-95 transition">
          <span className="text-3xl mb-1">👥</span>
          <span className="text-xs opacity-80 mb-1">Facebook</span>
          গ্রুপ
        </a>
      </div>
    </div>
  );
};

const ProfilePage: React.FC<{ user: UserProfile; onUpdate: (user: UserProfile) => void }> = ({ user, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(user);

  const handleSave = () => {
    localStorage.setItem('bmss_user', JSON.stringify(editData));
    onUpdate(editData);
    setIsEditing(false);
  };

  return (
    <div className="p-6">
      <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-8 mb-8 border border-white/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4">
          <div className="w-24 h-24 bg-red-50 rounded-full blur-3xl opacity-50"></div>
        </div>

        <div className="flex justify-between items-start mb-8 relative z-10">
          <div className="w-24 h-24 bg-gradient-to-tr from-red-500 to-pink-500 rounded-3xl shadow-xl flex items-center justify-center text-5xl text-white transform -rotate-3">👤</div>
          {!isEditing && (
            <button onClick={() => setIsEditing(true)} className="bg-blue-50 text-blue-600 px-4 py-2 rounded-2xl font-bold text-sm border border-blue-100 shadow-sm active:scale-90 transition">এডিট প্রোফাইল</button>
          )}
        </div>

        {isEditing ? (
          <div className="space-y-4 relative z-10">
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">পূর্ণ নাম</p>
              <input 
                className="w-full bg-transparent font-bold text-gray-700 outline-none" 
                value={editData.name} 
                onChange={e => setEditData({...editData, name: e.target.value})}
              />
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">ফোন নাম্বার</p>
              <input 
                className="w-full bg-transparent font-bold text-gray-700 outline-none" 
                value={editData.phone} 
                onChange={e => setEditData({...editData, phone: e.target.value})}
              />
            </div>
            <div className="flex space-x-3 pt-4">
              <button onClick={handleSave} className="flex-1 bg-green-600 text-white py-4 rounded-2xl font-bold shadow-lg">সেভ করুন</button>
              <button onClick={() => setIsEditing(false)} className="flex-1 bg-gray-400 text-white py-4 rounded-2xl font-bold">বাতিল</button>
            </div>
          </div>
        ) : (
          <div className="space-y-6 relative z-10">
            <div>
              <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest mb-1">মেম্বার নাম</p>
              <p className="font-black text-3xl text-gray-800">{user.name}</p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-red-50 p-4 rounded-3xl border border-red-100">
                <p className="text-[10px] text-red-400 font-bold uppercase mb-1">রক্তের গ্রুপ</p>
                <p className="font-black text-3xl text-red-600">{user.bloodGroup}</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-3xl border border-blue-100">
                <p className="text-[10px] text-blue-400 font-bold uppercase mb-1">মোট রক্তদান</p>
                <p className="font-black text-3xl text-blue-700">{user.donationCount} <span className="text-sm font-normal">বার</span></p>
              </div>
            </div>
            <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400 font-bold">ফোন</span>
                <span className="font-bold text-gray-700">{user.phone}</span>
              </div>
              <div className="flex justify-between items-center border-t border-gray-100 pt-3">
                <span className="text-xs text-gray-400 font-bold">বয়স</span>
                <span className="font-bold text-gray-700">{user.age} বছর</span>
              </div>
              <div className="flex justify-between items-center border-t border-gray-100 pt-3">
                <span className="text-xs text-gray-400 font-bold">সর্বশেষ দান</span>
                <span className="font-bold text-gray-700">{user.lastDonationDate || 'কখনো না'}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="text-red-400 w-full text-center py-4 font-bold opacity-60 hover:opacity-100 transition">সেশনটি বন্ধ করুন (লগ আউট)</button>
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [step, setStep] = useState<'splash' | 'login' | 'main'>('splash');
  const [activeTab, setActiveTab] = useState<'home' | 'support' | 'bmss' | 'profile'>('home');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [selectedList, setSelectedList] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('bmss_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  if (step === 'splash') {
    return <SplashScreen onComplete={() => setStep(user ? 'main' : 'login')} />;
  }

  if (step === 'login' && !user) {
    return <LoginScreen onLogin={(userData) => { setUser(userData); setStep('main'); }} />;
  }

  const renderTab = () => {
    if (selectedList) {
      return <ListView type={selectedList} onBack={() => setSelectedList(null)} />;
    }
    switch (activeTab) {
      case 'home': return <HomePage onViewList={setSelectedList} />;
      case 'support': return <SohayotaPage />;
      case 'bmss': return <BMSSPage />;
      case 'profile': return <ProfilePage user={user!} onUpdate={setUser} />;
    }
  };

  const getHeaderTitle = () => {
    if (selectedList) return 'বিস্তারিত তথ্য';
    switch (activeTab) {
      case 'home': return 'বিএমএসএস হোম';
      case 'support': return 'সহায়তা কেন্দ্র';
      case 'bmss': return 'সংগঠন পরিচিতি';
      case 'profile': return 'আমার প্রোফাইল';
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen relative flex flex-col overflow-hidden">
      {/* Universal Background for the whole app container */}
      <div 
        className="fixed inset-0 bg-cover bg-center z-0 scale-105 opacity-40 grayscale-[20%]"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1497211419994-14ae40a3c7a3?auto=format&fit=crop&q=80&w=1000")' }}
      ></div>
      <div className="fixed inset-0 bg-white/40 z-5 backdrop-blur-[2px]"></div>

      {/* Header */}
      <header className="relative z-30 bg-white/90 backdrop-blur-xl p-6 pt-12 pb-6 flex items-center justify-between shadow-sm sticky top-0 border-b border-gray-100">
        <div>
          <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-0.5">Bholahat Manobseba</p>
          <h1 className="text-xl font-black text-gray-800">{getHeaderTitle()}</h1>
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg border border-white/40 animate-pulse">❤️</div>
      </header>

      {/* Content */}
      <main className="flex-grow relative z-20 overflow-y-auto">
        {renderTab()}
      </main>

      {/* Footer / Developer Note */}
      <footer className="relative z-20 bg-white/60 backdrop-blur-sm py-4 text-center text-[10px] text-gray-400 mb-20">
        <p className="tracking-widest uppercase">Developed by <span className="font-black text-red-600">Nasif Iqbal</span></p>
      </footer>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-2xl border-t border-gray-100 flex justify-around items-center py-4 shadow-[0_-10px_30px_rgba(0,0,0,0.08)] z-40 max-w-md mx-auto rounded-t-[2.5rem]">
        {[
          { id: 'home', label: 'হোম', icon: '🏠' },
          { id: 'support', label: 'সহায়তা', icon: '🆘' },
          { id: 'bmss', label: 'BMSS', icon: '🫂' },
          { id: 'profile', label: 'প্রোফাইল', icon: '👤' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id as any); setSelectedList(null); }}
            className={`flex flex-col items-center space-y-1.5 transition-all duration-300 relative group ${activeTab === tab.id ? 'text-red-600 scale-110' : 'text-gray-300 hover:text-gray-500'}`}
          >
            {activeTab === tab.id && <div className="absolute -top-3 w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>}
            <span className={`text-2xl transition-transform group-active:scale-90 ${activeTab === tab.id ? 'drop-shadow-[0_0_8px_rgba(239,68,68,0.3)]' : ''}`}>{tab.icon}</span>
            <span className={`text-[10px] font-bold tracking-tight uppercase`}>{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
