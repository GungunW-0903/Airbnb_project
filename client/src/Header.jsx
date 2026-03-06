import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useRef, useEffect } from "react";
import { UserContext } from "./UserContext.jsx";
import { SearchContext } from "./SearchContext.jsx";

const DESTINATIONS = [
  { name: "Anywhere", desc: "Search all destinations", icon: "🌍" },
  { name: "Paris", desc: "France", icon: "🇫🇷" },
  { name: "Tokyo", desc: "Japan", icon: "🇯🇵" },
  { name: "New York", desc: "USA", icon: "🇺🇸" },
  { name: "Bali", desc: "Indonesia", icon: "🇮🇩" },
  { name: "London", desc: "UK", icon: "🇬🇧" },
  { name: "Dubai", desc: "UAE", icon: "🇦🇪" },
  { name: "Sydney", desc: "Australia", icon: "🇦🇺" },
  { name: "Rome", desc: "Italy", icon: "🇮🇹" },
  { name: "Barcelona", desc: "Spain", icon: "🇪🇸" },
];

const QUICK_DATES = [
  { label: "This weekend", getRange: () => { const d = new Date(); const sat = new Date(d); sat.setDate(d.getDate() + (6 - d.getDay())); const sun = new Date(sat); sun.setDate(sat.getDate() + 1); return { from: fmt(sat), to: fmt(sun) }; } },
  { label: "Next week", getRange: () => { const d = new Date(); const mon = new Date(d); mon.setDate(d.getDate() + (8 - d.getDay())); const fri = new Date(mon); fri.setDate(mon.getDate() + 4); return { from: fmt(mon), to: fmt(fri) }; } },
  { label: "Next month", getRange: () => { const d = new Date(); const s = new Date(d.getFullYear(), d.getMonth() + 1, 1); const e = new Date(d.getFullYear(), d.getMonth() + 1, 7); return { from: fmt(s), to: fmt(e) }; } },
  { label: "Any week", getRange: () => ({ from: '', to: '' }) },
];

function fmt(d) { return d.toISOString().split('T')[0]; }

export default function Header() {
  const { user, setUser } = useContext(UserContext);
  const { location, setLocation, checkIn, setCheckIn, checkOut, setCheckOut, guests, setGuests, clearSearch } = useContext(SearchContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activePanel, setActivePanel] = useState(null); // 'location' | 'dates' | 'guests'
  const [locSearch, setLocSearch] = useState('');
  const dropdownRef = useRef(null);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setActivePanel(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function logout() {
    setUser(null);
    localStorage.removeItem('user');
    setDropdownOpen(false);
    window.location.replace('/');
  }

  function handleSearch() {
    setActivePanel(null);
    navigate('/');
  }

  function selectDestination(name) {
    setLocation(name === 'Anywhere' ? '' : name);
    setLocSearch('');
    setActivePanel('dates');
  }

  function selectQuickDate(qd) {
    const { from, to } = qd.getRange();
    setCheckIn(from);
    setCheckOut(to);
    setActivePanel('guests');
  }

  const filteredDests = DESTINATIONS.filter(d =>
    d.name.toLowerCase().includes(locSearch.toLowerCase()) ||
    d.desc.toLowerCase().includes(locSearch.toLowerCase())
  );

  const hasFilters = location || checkIn || checkOut || guests > 1;

  const locationLabel = location || 'Anywhere';
  const dateLabel = (checkIn && checkOut)
    ? `${new Date(checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${new Date(checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
    : checkIn
      ? `${new Date(checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ...`
      : 'Any week';
  const guestsLabel = guests > 1 ? `${guests} guests` : 'Add guests';

  return (
    <div className="sticky top-0 z-50 animate-fade-in">
      <header className='flex justify-between items-center glass px-6 py-4 rounded-b-2xl mb-6'>
        <Link to={'/'} className="flex items-center gap-2 group" onClick={() => { clearSearch(); setActivePanel(null); }}>
          <div className="bg-gradient-to-br from-primary to-pink-500 p-2 rounded-xl text-white shadow-lg shadow-primary/30 group-hover:scale-110 group-active:scale-95 transition-all duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 -rotate-90 group-hover:rotate-0 transition-transform duration-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
            </svg>
          </div>
          <span className='font-bold text-2xl text-gradient tracking-tight translate-x-0 group-hover:translate-x-1 transition-transform'>airbnb</span>
        </Link>

        {/* ===== INTERACTIVE SEARCH BAR ===== */}
        <div className="hidden md:block relative" ref={searchRef}>
          <div className={`flex items-center border rounded-full py-1.5 px-1.5 shadow-md text-sm font-medium transition-all duration-300 ${
            activePanel ? 'border-primary/50 bg-gray-800 shadow-primary/10 scale-105' : 'border-gray-700 bg-gray-800/80 hover:border-gray-600 hover:shadow-cyan-500/10'
          }`}>
            {/* Location */}
            <button
              onClick={() => setActivePanel(activePanel === 'location' ? null : 'location')}
              className={`px-5 py-1.5 rounded-full transition-all duration-200 text-left min-w-[120px] ${
                activePanel === 'location' ? 'bg-gray-700 text-white shadow-inner' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}>
              <div className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Where</div>
              <div className={`truncate ${location ? 'text-white' : 'text-gray-400'}`}>{locationLabel}</div>
            </button>

            <div className='border-l border-gray-600/50 h-8 mx-0.5'></div>

            {/* Dates */}
            <button
              onClick={() => setActivePanel(activePanel === 'dates' ? null : 'dates')}
              className={`px-5 py-1.5 rounded-full transition-all duration-200 text-left min-w-[140px] ${
                activePanel === 'dates' ? 'bg-gray-700 text-white shadow-inner' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}>
              <div className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">When</div>
              <div className={`truncate ${checkIn ? 'text-white' : 'text-gray-400'}`}>{dateLabel}</div>
            </button>

            <div className='border-l border-gray-600/50 h-8 mx-0.5'></div>

            {/* Guests */}
            <button
              onClick={() => setActivePanel(activePanel === 'guests' ? null : 'guests')}
              className={`px-5 py-1.5 rounded-full transition-all duration-200 text-left min-w-[110px] ${
                activePanel === 'guests' ? 'bg-gray-700 text-white shadow-inner' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}>
              <div className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Who</div>
              <div className={`truncate ${guests > 1 ? 'text-white' : 'text-gray-400'}`}>{guestsLabel}</div>
            </button>

            {/* Search button */}
            <button
              onClick={handleSearch}
              className={`p-2.5 rounded-full transition-all duration-300 shadow-lg ml-1 ${
                hasFilters
                  ? 'bg-gradient-to-r from-primary to-pink-600 text-white hover:shadow-primary/50 scale-105'
                  : 'bg-primary text-white hover:bg-pink-600 hover:shadow-primary/50'
              }`}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </button>

            {/* Clear filters */}
            {hasFilters && (
              <button onClick={(e) => { e.stopPropagation(); clearSearch(); setActivePanel(null); }}
                className="ml-1 p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-all"
                title="Clear all filters">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* ===== LOCATION PANEL ===== */}
          {activePanel === 'location' && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[420px] glass-card rounded-3xl overflow-hidden shadow-2xl shadow-black/50 border border-gray-600 animate-fade-in-up z-50">
              <div className="p-4">
                <div className="relative mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search destinations..."
                    value={locSearch}
                    onChange={(e) => setLocSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-800/80 border border-gray-700 rounded-2xl text-gray-200 placeholder-gray-500 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all"
                    autoFocus
                  />
                </div>

                <div className="text-xs uppercase tracking-wider text-gray-500 font-bold px-1 mb-2">
                  {locSearch ? 'Search results' : 'Popular destinations'}
                </div>

                <div className="max-h-[280px] overflow-y-auto space-y-0.5 pr-1 custom-scrollbar">
                  {filteredDests.map((d, i) => (
                    <button
                      key={i}
                      onClick={() => selectDestination(d.name)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                        (d.name === 'Anywhere' && !location) || d.name === location
                          ? 'bg-primary/10 border border-primary/30 text-white'
                          : 'hover:bg-gray-700/50 text-gray-300 hover:text-white'
                      }`}>
                      <div className="w-10 h-10 rounded-xl bg-gray-700/80 flex items-center justify-center text-lg shrink-0">
                        {d.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{d.name}</div>
                        <div className="text-xs text-gray-500">{d.desc}</div>
                      </div>
                      {((d.name === 'Anywhere' && !location) || d.name === location) && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-primary ml-auto shrink-0">
                          <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                  ))}
                  {filteredDests.length === 0 && (
                    <div className="text-center py-6 text-gray-500 text-sm">No destinations found for "{locSearch}"</div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ===== DATES PANEL ===== */}
          {activePanel === 'dates' && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[440px] glass-card rounded-3xl overflow-hidden shadow-2xl shadow-black/50 border border-gray-600 animate-fade-in-up z-50">
              <div className="p-5">
                <h3 className="text-gray-200 font-bold mb-1">When's your trip?</h3>
                <p className="text-gray-500 text-xs mb-4">Pick dates or choose a quick option</p>

                {/* Quick date options */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {QUICK_DATES.map((qd, i) => (
                    <button
                      key={i}
                      onClick={() => selectQuickDate(qd)}
                      className="px-4 py-2 rounded-full border border-gray-700 text-sm text-gray-300 hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all">
                      {qd.label}
                    </button>
                  ))}
                </div>

                {/* Date inputs */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1.5 px-1">Check in</label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      min={fmt(new Date())}
                      className="w-full px-4 py-3 bg-gray-800/80 border border-gray-700 rounded-xl text-gray-200 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all text-sm [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1.5 px-1">Check out</label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      min={checkIn || fmt(new Date())}
                      className="w-full px-4 py-3 bg-gray-800/80 border border-gray-700 rounded-xl text-gray-200 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all text-sm [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Duration info */}
                {checkIn && checkOut && (
                  <div className="flex items-center justify-center gap-2 py-2 rounded-xl bg-primary/5 border border-primary/20 text-sm text-primary mb-3 animate-fade-in">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                    </svg>
                    {Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))} night{Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)) !== 1 ? 's' : ''}
                  </div>
                )}

                <button
                  onClick={() => setActivePanel('guests')}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary to-pink-600 text-white font-semibold text-sm hover:shadow-lg hover:shadow-primary/30 transition-all">
                  Next: Add guests →
                </button>
              </div>
            </div>
          )}

          {/* ===== GUESTS PANEL ===== */}
          {activePanel === 'guests' && (
            <div className="absolute top-full right-0 mt-3 w-[360px] glass-card rounded-3xl overflow-hidden shadow-2xl shadow-black/50 border border-gray-600 animate-fade-in-up z-50">
              <div className="p-5">
                <h3 className="text-gray-200 font-bold mb-1">Who's coming?</h3>
                <p className="text-gray-500 text-xs mb-5">Add the number of guests for your trip</p>

                {/* Guest types */}
                {[
                  { type: 'Adults', desc: 'Ages 13 or above', min: 1, value: guests },
                ].map((g) => (
                  <div key={g.type} className="flex items-center justify-between py-4 border-b border-gray-700/50">
                    <div>
                      <div className="font-semibold text-gray-200">{g.type}</div>
                      <div className="text-xs text-gray-500">{g.desc}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setGuests(Math.max(g.min, guests - 1))}
                        disabled={guests <= g.min}
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                          guests <= g.min
                            ? 'border-gray-700 text-gray-600 cursor-not-allowed'
                            : 'border-gray-600 text-gray-300 hover:border-primary hover:text-primary active:scale-90'
                        }`}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                        </svg>
                      </button>
                      <span className="w-8 text-center font-bold text-lg text-white">{guests}</span>
                      <button
                        onClick={() => setGuests(Math.min(16, guests + 1))}
                        disabled={guests >= 16}
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                          guests >= 16
                            ? 'border-gray-700 text-gray-600 cursor-not-allowed'
                            : 'border-gray-600 text-gray-300 hover:border-primary hover:text-primary active:scale-90'
                        }`}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}

                {/* Quick guest presets */}
                <div className="mt-4 mb-4">
                  <div className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-2">Quick select</div>
                  <div className="flex gap-2 flex-wrap">
                    {[1, 2, 3, 4, 5, 6, 8, 10].map(n => (
                      <button
                        key={n}
                        onClick={() => setGuests(n)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                          guests === n
                            ? 'bg-primary text-white shadow-md shadow-primary/30'
                            : 'border border-gray-700 text-gray-400 hover:border-primary/50 hover:text-primary'
                        }`}>
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Search summary + button */}
                <div className="p-3 rounded-xl bg-gray-800/60 border border-gray-700/50 mb-3">
                  <div className="text-xs text-gray-500 mb-1">Your search</div>
                  <div className="text-sm text-gray-300">
                    <span className="font-semibold text-white">{locationLabel}</span>
                    {checkIn && checkOut && <> · {dateLabel}</>}
                    <> · {guests} guest{guests !== 1 ? 's' : ''}</>
                  </div>
                </div>

                <button
                  onClick={handleSearch}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-pink-600 text-white font-bold text-sm hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                  Search
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right side: User area */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => user ? setDropdownOpen(!dropdownOpen) : null}
            className='flex items-center gap-3 border border-gray-700 bg-gray-800/80 rounded-full py-1.5 px-3 hover:bg-gray-700/80 transition-all cursor-pointer'>

            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-300">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>

            {user && user.name && (
              <span className="hidden sm:block font-semibold text-gray-200 text-sm max-w-[120px] truncate">
                {user.name}
              </span>
            )}

            {user && user.name ? (
              <div className="bg-gray-500 text-white rounded-full border-2 border-primary/50 overflow-hidden w-8 h-8 flex justify-center items-center ring-2 ring-primary/20">
                <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}&backgroundColor=F5385D`} alt="avatar" className="w-full h-full object-cover" />
              </div>
            ) : (
              <Link to="/login" className='bg-gray-500 text-white rounded-full border-gray-500 overflow-hidden'>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 relative top-1">
                  <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
                </svg>
              </Link>
            )}
          </button>

          {/* Dropdown menu for logged-in user */}
          {dropdownOpen && user && (
            <div className="absolute right-0 top-full mt-2 w-64 glass-card rounded-2xl overflow-hidden shadow-2xl shadow-black/50 animate-fade-in-up border border-gray-600 z-50">
              {/* User info header */}
              <div className="p-4 border-b border-gray-700 bg-gradient-to-r from-primary/10 to-pink-500/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/50 shrink-0">
                    <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}&backgroundColor=F5385D`} alt="avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-gray-100 truncate">{user.name}</div>
                    <div className="text-xs text-gray-400 truncate">{user.email}</div>
                  </div>
                </div>
              </div>

              {/* Menu items */}
              <div className="p-2">
                <Link to="/account" onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-700/50 text-gray-300 hover:text-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                  </svg>
                  My Profile
                </Link>
                <Link to={`/account/showbookings/${user.name}`} onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-700/50 text-gray-300 hover:text-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5" />
                  </svg>
                  My Bookings
                </Link>
                <Link to="/account/places" onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-700/50 text-gray-300 hover:text-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819" />
                  </svg>
                  My Accommodations
                </Link>
              </div>

              {/* Logout */}
              <div className="p-2 border-t border-gray-700">
                <button onClick={logout}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-all w-full">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
                  </svg>
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    </div>
  )
}