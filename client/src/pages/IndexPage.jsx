import { Link } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import PlaceImg from "../PlaceImg.jsx";
import { UserContext } from "../UserContext.jsx";
import { SearchContext } from "../SearchContext.jsx";

const CATEGORIES = [
  { label: "Beachfront", icon: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" },
  { label: "Mountain", icon: "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" },
  { label: "Lake view", icon: "M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" },
  { label: "City", icon: "M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" },
  { label: "Luxury", icon: "M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" },
  { label: "Countryside", icon: "M2.25 12 11.204 3.045c.44-.423 1.152-.423 1.592 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" },
  { label: "Tropical", icon: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" },
  { label: "Historic", icon: "M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" },
];

const POPULAR_DESTINATIONS = [
  { name: "Paris", country: "France", emoji: "🇫🇷", gradient: "from-blue-500/20 to-purple-500/20" },
  { name: "Tokyo", country: "Japan", emoji: "🇯🇵", gradient: "from-red-500/20 to-pink-500/20" },
  { name: "New York", country: "USA", emoji: "🇺🇸", gradient: "from-yellow-500/20 to-orange-500/20" },
  { name: "Bali", country: "Indonesia", emoji: "🇮🇩", gradient: "from-green-500/20 to-teal-500/20" },
  { name: "London", country: "UK", emoji: "🇬🇧", gradient: "from-indigo-500/20 to-blue-500/20" },
  { name: "Dubai", country: "UAE", emoji: "🇦🇪", gradient: "from-amber-500/20 to-yellow-500/20" },
];

const TESTIMONIALS = [
  { name: "Sarah M.", text: "Absolutely incredible experience! The booking process was seamless and the stay exceeded all expectations.", rating: 5, location: "Paris, France" },
  { name: "James K.", text: "Found the perfect beachfront villa for our family vacation. The host was amazing and the views were breathtaking.", rating: 5, location: "Bali, Indonesia" },
  { name: "Priya R.", text: "Best travel platform I've ever used. Great prices, verified listings, and wonderful customer support.", rating: 5, location: "Tokyo, Japan" },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function IndexPage() {
  const [places, setPlaces] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useContext(UserContext);
  const { location, checkIn, checkOut, guests } = useContext(SearchContext);
    const vite=import.meta.env.VITE_API_URL;

  useEffect(() => {
    async function fetchPlaces() {
      try {
        const response = await fetch(`${vite}/places`);
        if (response.ok) {
          const data = await response.json();
          setPlaces(data);
        }
      } catch (err) {
        console.error('Failed to fetch places:', err);
      }
      setLoaded(true);
    }
    fetchPlaces();
  }, []);

  const filteredPlaces = places.filter(place => {
    // Text search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!(place.title?.toLowerCase().includes(q) || place.address?.toLowerCase().includes(q))) {
        return false;
      }
    }
    // Header location filter
    if (location) {
      const loc = location.toLowerCase();
      if (!(place.title?.toLowerCase().includes(loc) || place.address?.toLowerCase().includes(loc))) {
        return false;
      }
    }
    // Guest filter
    if (guests > 1 && place.maxGuests && place.maxGuests < guests) {
      return false;
    }
    return true;
  });

  const hasHeaderFilters = location || checkIn || checkOut || guests > 1;

  return (
    <div>
      {/* ===== PERSONALIZED WELCOME BANNER (shown when logged in) ===== */}
      {user && user.name && (
        <div className="px-4 pt-4 animate-fade-in-up">
          <div className="max-w-5xl mx-auto glass-card p-6 flex items-center gap-4 bg-gradient-to-r from-primary/10 via-pink-500/5 to-transparent border-primary/20">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/50 shrink-0 shadow-lg shadow-primary/20">
              <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}&backgroundColor=F5385D`} alt="avatar" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-100">
                {getGreeting()}, <span className="text-gradient">{user.name.split(' ')[0]}</span>! 👋
              </h2>
              <p className="text-gray-400 text-sm mt-0.5">Ready to discover your next adventure?</p>
            </div>
            <div className="ml-auto hidden md:flex gap-2">
              <Link to={`/account/showbookings/${user.name}`} className="px-4 py-2 glass-card text-sm text-gray-300 hover:text-white hover:border-primary/30 transition-all flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5" />
                </svg>
                My Bookings
              </Link>
              <Link to="/account/places" className="px-4 py-2 glass-card text-sm text-gray-300 hover:text-white hover:border-primary/30 transition-all flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Add Place
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden px-4 pt-16 pb-20 text-center">
        {/* Animated gradient orbs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float pointer-events-none"></div>
        <div className="absolute -bottom-28 -right-28 w-[28rem] h-[28rem] bg-pink-500/15 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-cyan-500/8 rounded-full blur-3xl animate-pulse-slow pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium animate-fade-in-up">
            🏡 Over {places.length || '...'} stays available worldwide
          </div>

          <h1 className="text-6xl md:text-8xl font-extrabold animate-fade-in-up leading-tight" style={{ animationDelay: '100ms' }}>
            <span className="text-gradient">Find your</span>
            <br />
            <span className="text-gray-100">next stay</span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-gray-400 animate-fade-in-up max-w-2xl mx-auto leading-relaxed" style={{ animationDelay: '250ms' }}>
            Discover extraordinary homes, unique experiences, and places to stay around the world.
          </p>

          {/* Interactive search bar */}
          <div className="mt-10 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="inline-flex items-center gap-3 glass-card px-6 py-3 max-w-lg w-full">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-primary shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <input
                type="text"
                placeholder="Search destinations, places..."
                className="bg-transparent border-none focus:ring-0 focus:border-none p-0 text-gray-300 placeholder-gray-500 w-full text-lg outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-gray-400 hover:text-white transition-colors shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-12 flex justify-center gap-12 md:gap-20 animate-fade-in-up" style={{ animationDelay: '550ms' }}>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-gradient">{places.length}+</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest mt-2">Places</div>
            </div>
            <div className="border-l border-gray-700"></div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-gradient">50+</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest mt-2">Cities</div>
            </div>
            <div className="border-l border-gray-700"></div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-gradient">4.9</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest mt-2">Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATEGORY PILLS ===== */}
      <section className="px-4 mb-10">
        <div className="flex justify-center gap-3 flex-wrap animate-fade-in-up" style={{ animationDelay: '650ms' }}>
          {CATEGORIES.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(activeCategory === cat.label ? null : cat.label)}
              className={`flex items-center gap-2 px-5 py-2.5 glass-card cursor-pointer transition-all text-sm ${
                activeCategory === cat.label
                  ? 'border-primary/60 text-primary bg-primary/10 shadow-lg shadow-primary/10'
                  : 'text-gray-400 hover:border-primary/40 hover:text-primary'
              }`}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d={cat.icon} />
              </svg>
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* ===== POPULAR DESTINATIONS ===== */}
      <section className="px-4 mb-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-100 mb-8 animate-fade-in">
            <span className="text-gradient">Popular</span> destinations
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {POPULAR_DESTINATIONS.map((dest, i) => (
              <div
                key={i}
                className="glass-card p-4 text-center cursor-pointer group hover:border-primary/40 transition-all animate-fade-in-up hover:-translate-y-1"
                style={{ animationDelay: `${i * 80}ms` }}>
                <div className={`w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${dest.gradient} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                  {dest.emoji}
                </div>
                <div className="font-bold text-gray-100 group-hover:text-primary transition-colors">{dest.name}</div>
                <div className="text-xs text-gray-500 mt-0.5">{dest.country}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ACTIVE SEARCH FILTERS BANNER ===== */}
      {hasHeaderFilters && (
        <section className="px-4 mb-8 animate-fade-in-up">
          <div className="max-w-6xl mx-auto">
            <div className="glass-card p-4 flex flex-wrap items-center gap-3 border-primary/20 bg-primary/5">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
                </svg>
                Active filters:
              </div>
              {location && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-800 border border-gray-700 text-sm text-gray-200">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                  {location}
                </span>
              )}
              {checkIn && checkOut && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-800 border border-gray-700 text-sm text-gray-200">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                  </svg>
                  {new Date(checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – {new Date(checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              )}
              {guests > 1 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-800 border border-gray-700 text-sm text-gray-200">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                  </svg>
                  {guests} guest{guests !== 1 ? 's' : ''}
                </span>
              )}
              <div className="ml-auto text-sm font-semibold text-primary">
                {filteredPlaces.length} result{filteredPlaces.length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== PLACES GRID ===== */}
      <section className="px-4 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-gray-100 animate-fade-in">
              {hasHeaderFilters ? (
                <><span className="text-gradient">Search</span> results</>
              ) : (
                <><span className="text-gradient">Explore</span> top-rated stays</>
              )}
            </h2>
            {(searchQuery || hasHeaderFilters) && (
              <div className="text-sm text-gray-400 animate-fade-in">
                {filteredPlaces.length} result{filteredPlaces.length !== 1 ? 's' : ''} found
              </div>
            )}
          </div>
          <div className="grid gap-x-6 gap-y-10 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredPlaces.length > 0 && filteredPlaces.map((place, i) => (
              <Link
                to={'/places/' + place._id}
                className="group animate-fade-in-up"
                style={{ animationDelay: `${i * 80}ms` }}
                key={place._id}>
                <div className="glass-card overflow-hidden p-3 relative hover:-translate-y-1 transition-all duration-300">
                  <div className="rounded-xl overflow-hidden mb-3 aspect-square relative z-10 transition-transform duration-500 group-hover:scale-[1.03]">
                    <PlaceImg place={place} />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                    {/* Favorite button */}
                    <button className="absolute top-2 right-2 p-2 rounded-full bg-black/30 backdrop-blur-sm text-white hover:text-primary hover:scale-110 transition-all z-20" onClick={(e) => e.preventDefault()}>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                      </svg>
                    </button>
                    {/* Rating badge */}
                    <div className="absolute bottom-2 left-2 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/40 backdrop-blur-sm text-white text-xs z-20">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-yellow-400">
                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                      </svg>
                      {(4.5 + Math.random() * 0.5).toFixed(1)}
                    </div>
                  </div>

                  <h3 className="font-bold text-gray-100 truncate text-lg group-hover:text-primary transition-colors">{place.address}</h3>
                  <h2 className="text-sm text-gray-400 truncate mb-1">{place.title}</h2>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-bold text-gradient text-lg">${place.price} <span className="text-sm text-gray-400 font-normal">per night</span></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {loaded && filteredPlaces.length === 0 && (
            <div className="text-center py-20 text-gray-500 animate-fade-in">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mx-auto mb-4 text-gray-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
              </svg>
              {searchQuery ? `No places found for "${searchQuery}". Try a different search.` : 'No places available yet. Check back soon!'}
            </div>
          )}
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-100 text-center mb-4">
            How <span className="text-gradient">it works</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">Book your perfect stay in just a few simple steps</p>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Search", desc: "Browse through our curated collection of unique places worldwide.", icon: "m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" },
              { step: "02", title: "Discover", desc: "Explore detailed listings with photos, reviews, and amenities.", icon: "M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" },
              { step: "03", title: "Book", desc: "Select your dates, guests, and book instantly with secure payment.", icon: "M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5" },
              { step: "04", title: "Enjoy", desc: "Check in and enjoy your incredible stay. Make memories that last!", icon: "M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" },
            ].map((item, i) => (
              <div key={i} className="text-center glass-card p-6 group hover:border-primary/30 transition-all animate-fade-in-up relative" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="absolute -top-3 -right-3 text-5xl font-black text-gray-800/50 select-none">{item.step}</div>
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-100 mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-100 text-center mb-4">
            What our <span className="text-gradient">guests say</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">Real stories from real travelers around the world</p>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="glass-card p-6 group hover:border-primary/30 transition-all animate-fade-in-up relative" style={{ animationDelay: `${i * 120}ms` }}>
                {/* Quote icon */}
                <div className="absolute top-4 right-4 text-primary/20">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11h4v10H0z" />
                  </svg>
                </div>
                {/* Stars */}
                <div className="flex gap-1 mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <svg key={j} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-400">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-gray-700/50">
                  <div className="w-9 h-9 rounded-full overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${t.name}&backgroundColor=F5385D`} alt="" className="w-full h-full" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-200 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-100 text-center mb-12">
            Why choose <span className="text-gradient">airbnb</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-8 text-center group hover:border-primary/30 transition-all">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-primary">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-100 mb-2">Verified Stays</h3>
              <p className="text-gray-400 text-sm">Every listing is verified for quality, safety, and accuracy.</p>
            </div>
            <div className="glass-card p-8 text-center group hover:border-primary/30 transition-all">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-primary">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-100 mb-2">Best Prices</h3>
              <p className="text-gray-400 text-sm">Competitive pricing with no hidden fees. What you see is what you pay.</p>
            </div>
            <div className="glass-card p-8 text-center group hover:border-primary/30 transition-all">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-primary">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-100 mb-2">24/7 Support</h3>
              <p className="text-gray-400 text-sm">Round-the-clock customer support to help you at any time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER / CTA SECTION ===== */}
      <section className="px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/15 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">
                Ready to start your <span className="text-gradient">adventure</span>?
              </h2>
              <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                Join thousands of travelers who have found their perfect stay. Sign up and get exclusive deals on your first booking.
              </p>
              {user ? (
                <Link to="/account/places" className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-pink-500 px-8 py-4 rounded-2xl text-white font-bold text-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  List Your Property
                </Link>
              ) : (
                <Link to="/register" className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-pink-500 px-8 py-4 rounded-2xl text-white font-bold text-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
                  Get Started Free
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-gray-800 px-4 py-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-gradient-to-br from-primary to-pink-500 p-2 rounded-xl text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                  </svg>
                </div>
                <span className="font-bold text-xl text-gradient">airbnb</span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">Discover extraordinary places to stay around the world.</p>
            </div>
            {/* Links */}
            <div>
              <h4 className="font-semibold text-gray-200 mb-3">Company</h4>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="hover:text-gray-300 cursor-pointer transition-colors">About</div>
                <div className="hover:text-gray-300 cursor-pointer transition-colors">Careers</div>
                <div className="hover:text-gray-300 cursor-pointer transition-colors">Blog</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-200 mb-3">Support</h4>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="hover:text-gray-300 cursor-pointer transition-colors">Help Center</div>
                <div className="hover:text-gray-300 cursor-pointer transition-colors">Safety</div>
                <div className="hover:text-gray-300 cursor-pointer transition-colors">Cancellation</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-200 mb-3">Legal</h4>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="hover:text-gray-300 cursor-pointer transition-colors">Privacy Policy</div>
                <div className="hover:text-gray-300 cursor-pointer transition-colors">Terms of Service</div>
                <div className="hover:text-gray-300 cursor-pointer transition-colors">Cookie Policy</div>
              </div>
            </div>
          </div>
          {/* Bottom bar */}
          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-600">© 2026 Airbnb Clone. All rights reserved.</div>
            <div className="flex gap-4">
              <div className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-primary cursor-pointer transition-colors">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </div>
              <div className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-primary cursor-pointer transition-colors">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </div>
              <div className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-primary cursor-pointer transition-colors">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z"/></svg>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}