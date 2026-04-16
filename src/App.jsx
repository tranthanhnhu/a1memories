import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Image as ImageIcon,
  User,
  ArrowLeft,
  MapPin,
  Clock,
  QrCode,
  Camera,
  Upload,
  Heart,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';

// --- MOCK DATA ---
const MOCK_WEDDINGS = [
  {
    id: 'w1',
    bride: 'Sarah',
    groom: 'Michael',
    date: '2026-04-18',
    time: '15:00',
    location: 'Sunset Bay Resort, Malibu',
    mapUrl: '#',
    qrCodeUrl:
      'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GiftForSarahAndMichael',
    coverImg:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
    description: 'Join us as we tie the knot by the sea!',
  },
  {
    id: 'w2',
    bride: 'Emily',
    groom: 'David',
    date: '2026-04-25',
    time: '14:30',
    location: 'Botanical Gardens, City Center',
    mapUrl: '#',
    qrCodeUrl:
      'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GiftForEmilyAndDavid',
    coverImg:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800',
    description: 'A celebration of love among the flowers.',
  },
  {
    id: 'w3',
    bride: 'Jessica',
    groom: 'Daniel',
    date: '2026-05-10',
    time: '16:00',
    location: 'Grand Plaza Hotel, Downtown',
    mapUrl: '#',
    qrCodeUrl:
      'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GiftForJessicaAndDaniel',
    coverImg:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
    description:
      'We cannot wait to share our special day with our favorite people.',
  },
];

const INITIAL_PHOTOS = [
  {
    id: 'p1',
    weddingId: 'w1',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p2',
    weddingId: 'w1',
    url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p3',
    weddingId: 'w2',
    url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=400',
  },
];

// --- STYLES FOR ANIMATIONS ---
const customStyles = `
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fade-in 0.4s ease-out forwards;
  }
  @keyframes confetti-fall {
    0% { transform: translateY(-100vh) rotate(0deg); }
    100% { transform: translateY(100vh) rotate(360deg); }
  }
  .confetti {
    position: fixed;
    width: 10px;
    height: 10px;
    background-color: #fca5a5;
    animation: confetti-fall 3s linear forwards;
    z-index: 50;
    pointer-events: none;
  }
  .glass-card {
    background: rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
  }
  /* Hide scrollbar for clean UI */
  ::-webkit-scrollbar { width: 0px; background: transparent; }
`;

// --- COMPONENTS ---

const Confetti = () => {
  useEffect(() => {
    const container = document.getElementById('confetti-container');
    if (!container) return;

    const colors = ['#fca5a5', '#fbcfe8', '#fde047', '#a7f3d0', '#ffffff'];
    for (let i = 0; i < 60; i++) {
      const conf = document.createElement('div');
      conf.classList.add('confetti');
      conf.style.left = Math.random() * 100 + 'vw';
      conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      conf.style.animationDuration = Math.random() * 2 + 2 + 's';
      conf.style.animationDelay = Math.random() * 0.5 + 's';
      if (Math.random() > 0.5) conf.style.borderRadius = '50%';
      container.appendChild(conf);
    }

    const cleanup = setTimeout(() => {
      if (container) container.innerHTML = '';
    }, 4000);

    return () => clearTimeout(cleanup);
  }, []);

  return (
    <div
      id="confetti-container"
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
    />
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('calendar');
  const [selectedWedding, setSelectedWedding] = useState(null);
  const [photos, setPhotos] = useState(INITIAL_PHOTOS);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // App Wrapper (Mobile First)
  return (
    <div className="min-h-screen bg-[#fcf9f9] text-gray-800 font-sans flex justify-center">
      <style>{customStyles}</style>

      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative flex flex-col overflow-hidden">
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto pb-20 relative">
          {selectedWedding ? (
            <WeddingDetail
              wedding={selectedWedding}
              onBack={() => setSelectedWedding(null)}
              photos={photos.filter((p) => p.weddingId === selectedWedding.id)}
              onOpenUpload={() => setIsUploadOpen(true)}
            />
          ) : (
            <div className="animate-fade-in h-full">
              {activeTab === 'calendar' && (
                <CalendarView weddings={MOCK_WEDDINGS} onSelect={setSelectedWedding} />
              )}
              {activeTab === 'memories' && (
                <MemoriesView
                  photos={photos}
                  weddings={MOCK_WEDDINGS}
                  onWeddingSelect={setSelectedWedding}
                />
              )}
              {activeTab === 'profile' && <ProfileView />}
            </div>
          )}
        </main>

        {/* Upload Modal */}
        {isUploadOpen && (
          <UploadModal
            wedding={selectedWedding}
            onClose={() => setIsUploadOpen(false)}
            onUpload={(newPhoto) => {
              setPhotos([newPhoto, ...photos]);
              setIsUploadOpen(false);
            }}
          />
        )}

        {/* Bottom Navigation */}
        {!selectedWedding && (
          <nav className="absolute bottom-0 w-full glass-card border-t border-gray-100 px-6 py-4 flex justify-between items-center z-40 rounded-t-3xl">
            <NavItem
              icon={<Calendar size={24} />}
              label="Calendar"
              isActive={activeTab === 'calendar'}
              onClick={() => setActiveTab('calendar')}
            />
            <NavItem
              icon={<ImageIcon size={24} />}
              label="Memories"
              isActive={activeTab === 'memories'}
              onClick={() => setActiveTab('memories')}
            />
            <NavItem
              icon={<User size={24} />}
              label="Profile"
              isActive={activeTab === 'profile'}
              onClick={() => setActiveTab('profile')}
            />
          </nav>
        )}
      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function NavItem({ icon, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-rose-400 scale-110' : 'text-gray-400 hover:text-rose-300'}`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

function CalendarView({ weddings, onSelect }) {
  // Simple calendar logic
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1)); // April 2026

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();
  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const prevMonth = () =>
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () =>
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const getWeddingForDay = (day) => {
    const formattedDate = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return weddings.find((w) => w.date === formattedDate);
  };

  return (
    <div className="pt-10 px-6 pb-6">
      <header className="mb-8 text-center">
        <h1 className="text-2xl font-serif text-gray-800">A1 Class of '26</h1>
        <p className="text-sm text-rose-400 font-medium tracking-widest uppercase mt-1">
          Wedding Calendar
        </p>
      </header>

      <div className="glass-card rounded-3xl p-5 mb-8">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={prevMonth}
            className="p-2 text-gray-400 hover:text-rose-400 transition-colors bg-white rounded-full shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-lg font-semibold text-gray-700">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <button
            onClick={nextMonth}
            className="p-2 text-gray-400 hover:text-rose-400 transition-colors bg-white rounded-full shadow-sm"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-y-4 gap-x-2 text-center text-xs font-medium text-gray-400 mb-2">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-3 gap-x-2 text-center text-sm">
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const wedding = getWeddingForDay(day);

            return (
              <div key={day} className="flex justify-center relative">
                <button
                  onClick={() => wedding && onSelect(wedding)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300
                    ${wedding ? 'bg-gradient-to-tr from-rose-200 to-pink-100 text-rose-800 shadow-md transform hover:scale-110 font-bold' : 'text-gray-600 hover:bg-gray-50'}
                  `}
                >
                  {day}
                  {wedding && (
                    <Heart size={10} className="absolute -bottom-1 text-rose-500 fill-rose-500" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-gray-800 mb-4 px-2 uppercase tracking-wide">
          Upcoming Events
        </h3>
        <div className="space-y-4">
          {weddings
            .filter((w) => new Date(w.date) >= new Date(currentDate.getFullYear(), currentDate.getMonth(), 1))
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map((wedding) => (
              <div
                key={wedding.id}
                onClick={() => onSelect(wedding)}
                className="glass-card rounded-2xl p-4 flex gap-4 items-center cursor-pointer transform transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={wedding.coverImg}
                  alt="Couple"
                  className="w-16 h-16 rounded-xl object-cover shadow-sm"
                />
                <div className="flex-1">
                  <h4 className="font-serif font-semibold text-gray-800">
                    {wedding.bride} & {wedding.groom}
                  </h4>
                  <p className="text-xs text-rose-400 font-medium mt-1">
                    {new Date(wedding.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                  <p className="text-xs text-gray-500 mt-1 truncate">{wedding.location}</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

function WeddingDetail({ wedding, onBack, photos, onOpenUpload }) {
  return (
    <div className="animate-fade-in bg-[#fcf9f9] min-h-screen">
      <Confetti />

      {/* Cover Image & Header */}
      <div className="relative h-72 w-full">
        <img src={wedding.coverImg} alt="Cover" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#fcf9f9]" />

        <button
          onClick={onBack}
          className="absolute top-10 left-4 w-10 h-10 glass-card rounded-full flex items-center justify-center text-gray-800 z-10"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      {/* Info Card (Overlapping) */}
      <div className="-mt-16 px-6 relative z-10">
        <div className="glass-card rounded-3xl p-6 text-center shadow-xl mb-6">
          <h1 className="text-3xl font-serif text-gray-800 mb-1">
            {wedding.bride} & {wedding.groom}
          </h1>
          <p className="text-sm text-gray-500 italic mb-4">{wedding.description}</p>

          <div className="flex flex-col gap-3 text-sm text-gray-600 text-left mt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-400 shrink-0">
                <Clock size={18} />
              </div>
              <div>
                <p className="font-semibold text-gray-800">
                  {new Date(wedding.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
                <p className="text-xs">{wedding.time}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-500 shrink-0">
                <MapPin size={18} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{wedding.location}</p>
                <a href={wedding.mapUrl} className="text-xs text-teal-500 hover:underline">
                  Open in Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* QR Code Section */}
        <div className="glass-card rounded-3xl p-6 mb-6 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center mb-3">
            <QrCode size={24} />
          </div>
          <h3 className="font-semibold text-gray-800 mb-1">Wedding Gift</h3>
          <p className="text-xs text-gray-500 mb-4">Bless the couple with a gift via QR code</p>
          <img
            src={wedding.qrCodeUrl}
            alt="QR Code"
            className="w-32 h-32 rounded-xl shadow-sm border border-gray-100"
          />
        </div>

        {/* Photo Gallery Section */}
        <div className="mb-6">
          <div className="flex justify-between items-end mb-4 px-2">
            <div>
              <h3 className="font-bold text-gray-800">Memories</h3>
              <p className="text-xs text-gray-500">{photos.length} photos</p>
            </div>
            <button
              onClick={onOpenUpload}
              className="bg-rose-400 text-white text-xs px-4 py-2 rounded-full font-medium shadow-md hover:bg-rose-500 transition flex items-center gap-2"
            >
              <Camera size={14} /> Upload
            </button>
          </div>

          {photos.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 pb-8">
              {photos.map((photo) => (
                <img
                  key={photo.id}
                  src={photo.url}
                  alt="Memory"
                  className="w-full h-40 object-cover rounded-2xl shadow-sm hover:opacity-90 transition"
                />
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-3xl p-8 text-center text-gray-400 pb-8">
              <ImageIcon size={32} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm">No memories uploaded yet.</p>
              <p className="text-xs mt-1">Be the first to share a moment!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MemoriesView({ photos, weddings, onWeddingSelect }) {
  const [filter, setFilter] = useState('all');

  const filteredPhotos =
    filter === 'all' ? photos : photos.filter((p) => p.weddingId === filter);

  return (
    <div className="pt-10 px-6 pb-24 min-h-screen">
      <header className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-serif text-gray-800">Memories</h1>
          <p className="text-sm text-gray-500 mt-1">Class of '26 Gallery</p>
        </div>
      </header>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-2 scrollbar-hide">
        <button
          onClick={() => setFilter('all')}
          className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition ${filter === 'all' ? 'bg-rose-400 text-white shadow-md' : 'glass-card text-gray-600'}`}
        >
          All Photos
        </button>
        {weddings.map((w) => (
          <button
            key={w.id}
            onClick={() => setFilter(w.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition ${filter === w.id ? 'bg-rose-400 text-white shadow-md' : 'glass-card text-gray-600'}`}
          >
            {w.bride} & {w.groom}
          </button>
        ))}
      </div>

      {/* Masonry-ish Grid */}
      <div className="columns-2 gap-3 space-y-3">
        {filteredPhotos.map((photo) => {
          const wedding = weddings.find((w) => w.id === photo.weddingId);
          return (
            <div key={photo.id} className="relative group break-inside-avoid">
              <img src={photo.url} alt="Memory" className="w-full rounded-2xl object-cover shadow-sm" />
              <div
                className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-end p-3 cursor-pointer"
                onClick={() => onWeddingSelect(wedding)}
              >
                <p className="text-white text-xs font-medium drop-shadow-md">
                  {wedding?.bride} & {wedding?.groom}
                </p>
              </div>
            </div>
          );
        })}
        {filteredPhotos.length === 0 && (
          <div className="col-span-2 text-center py-10 text-gray-400">
            <p>No photos found for this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ProfileView() {
  return (
    <div className="pt-10 px-6 pb-24 min-h-screen flex flex-col">
      <header className="mb-8">
        <h1 className="text-2xl font-serif text-gray-800">Profile</h1>
      </header>

      <div className="glass-card rounded-3xl p-6 flex flex-col items-center text-center mb-6">
        <div className="w-24 h-24 rounded-full bg-rose-100 flex items-center justify-center text-rose-400 mb-4 shadow-inner">
          <User size={40} />
        </div>
        <h2 className="text-lg font-bold text-gray-800">Classmate</h2>
        <p className="text-sm text-gray-500">Class of 2026</p>

        <button className="mt-6 w-full bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition">
          Edit Profile
        </button>
      </div>

      <div className="glass-card rounded-3xl p-4 space-y-2">
        {['Notifications', 'Privacy Settings', 'About App'].map((item, i) => (
          <div
            key={i}
            className="p-3 border-b border-white/40 last:border-0 flex justify-between items-center text-sm text-gray-700 cursor-pointer hover:bg-white/50 rounded-xl transition"
          >
            <span>{item}</span>
            <ChevronRight size={16} className="text-gray-400" />
          </div>
        ))}
      </div>
    </div>
  );
}

function UploadModal({ wedding, onClose, onUpload }) {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create local URL for preview
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const handleUpload = () => {
    if (preview) {
      onUpload({
        id: 'p' + Math.random().toString(36).substr(2, 9),
        weddingId: wedding.id,
        url: preview,
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200"
        >
          <X size={16} />
        </button>

        <h2 className="text-xl font-serif text-gray-800 mb-1">Upload Memory</h2>
        <p className="text-xs text-gray-500 mb-6">
          For {wedding.bride} & {wedding.groom}
        </p>

        {preview ? (
          <div className="mb-6 relative rounded-2xl overflow-hidden shadow-inner bg-gray-100">
            <img src={preview} alt="Preview" className="w-full h-64 object-cover" />
            <button
              onClick={() => setPreview(null)}
              className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-md text-gray-800 px-3 py-1.5 rounded-full text-xs font-medium shadow-sm"
            >
              Change Photo
            </button>
          </div>
        ) : (
          <label className="mb-6 border-2 border-dashed border-rose-200 bg-rose-50 rounded-2xl h-64 flex flex-col items-center justify-center cursor-pointer hover:bg-rose-100 transition">
            <Upload size={32} className="text-rose-400 mb-3" />
            <span className="text-sm font-medium text-gray-600">Tap to choose photo</span>
            <span className="text-xs text-gray-400 mt-1">Camera or Gallery</span>
            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </label>
        )}

        <button
          onClick={handleUpload}
          disabled={!preview}
          className={`w-full py-3 rounded-xl font-medium shadow-md transition-all ${preview ? 'bg-rose-400 text-white hover:bg-rose-500' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
        >
          Share Memory
        </button>
      </div>
    </div>
  );
}
