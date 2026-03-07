import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { differenceInCalendarDays, format } from "date-fns";

export function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [bookings, setBookings] = useState(null);
  const [showCancel, setShowCancel] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const VITE_API = import.meta.env.VITE_API_URL
  useEffect(() => {
    fetch(`${VITE_API}/bookings/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch booking');
        return res.json();
      })
      .then(data => setBookings(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!bookings) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  const nights = differenceInCalendarDays(new Date(bookings.checkOut), new Date(bookings.checkIn));
  const daysUntilTrip = differenceInCalendarDays(new Date(bookings.checkIn), new Date());
  const tripStarted = daysUntilTrip <= 0;
  const tripEnded = differenceInCalendarDays(new Date(), new Date(bookings.checkOut)) > 0;


  async function handleCancel() {
    setCancelling(true);
    try {
      await fetch(`${VITE_API}/bookings/${id}`, { method: 'DELETE' });
      navigate(-1);
    } catch (e) {
      console.error(e);
      setCancelling(false);
    }
  }

  // Full-screen photo gallery
  if (showAllPhotos) {
    return (
      <div className="fixed inset-0 z-50 bg-gray-900/95 backdrop-blur-sm overflow-y-auto">
        <div className="max-w-4xl mx-auto p-6">
          <div className="flex items-center justify-between mb-6 sticky top-0 z-10 py-4">
            <h2 className="text-2xl font-bold text-gray-100">Photos of {bookings.title}</h2>
            <button onClick={() => setShowAllPhotos(false)}
              className="flex items-center gap-2 px-4 py-2 glass-card text-gray-200 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
              Close
            </button>
          </div>
          <div className="space-y-4">
            {bookings?.photos?.map((photo, i) => (
              <img key={i} className="w-full rounded-2xl animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }} src={photo} alt="" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 pb-16 animate-fade-in">
      {/* Header */}
      <div className="mt-6 mb-6">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-100">{bookings.title}</h1>
          {/* Status Badge */}
          {tripEnded ? (
            <span className="px-3 py-1 bg-gray-700 text-gray-300 text-xs font-bold rounded-full uppercase tracking-wider">Completed</span>
          ) : (
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full uppercase tracking-wider border border-emerald-500/30 animate-pulse-slow">
              ✓ Confirmed
            </span>
          )}
        </div>
        <a className="inline-flex items-center gap-1 text-gray-400 hover:text-primary transition-colors"
          target="_blank" href={'https://maps.google.com/?q=' + bookings.address}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
          {bookings.address}
        </a>
      </div>

      {/* Trip Countdown / Status Banner */}
      <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
        {tripEnded ? (
          <div className="glass-card p-5 text-center">
            <div className="text-gray-400 text-sm uppercase tracking-wider mb-1">Trip status</div>
            <div className="text-2xl font-bold text-gray-300">Trip completed — hope you had a great stay! 🎉</div>
          </div>
        ) : tripStarted ? (
          <div className="glass-card p-5 text-center border-emerald-500/30">
            <div className="text-emerald-400 text-sm uppercase tracking-wider mb-1">Currently on trip</div>
            <div className="text-2xl font-bold text-gray-100">Enjoy your stay! 🏡</div>
          </div>
        ) : (
          <div className="glass-card p-5 text-center">
            <div className="text-gray-400 text-sm uppercase tracking-wider mb-1">Your trip starts in</div>
            <div className="flex items-center justify-center gap-4 mt-2">
              <div className="bg-gray-800 border border-gray-700 rounded-xl px-5 py-3">
                <div className="text-4xl font-extrabold text-gradient">{daysUntilTrip}</div>
                <div className="text-xs text-gray-500 uppercase mt-1">Days</div>
              </div>
              <div className="text-gray-600 text-2xl">•</div>
              <div className="bg-gray-800 border border-gray-700 rounded-xl px-5 py-3">
                <div className="text-4xl font-extrabold text-gradient">{nights}</div>
                <div className="text-xs text-gray-500 uppercase mt-1">Nights</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Booking Details Grid */}
      <div className="grid md:grid-cols-3 gap-4 mb-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5" />
            </svg>
            Check-in
          </div>
          <div className="text-xl font-bold text-gray-100">{format(new Date(bookings.checkIn), 'MMM dd, yyyy')}</div>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5" />
            </svg>
            Check-out
          </div>
          <div className="text-xl font-bold text-gray-100">{format(new Date(bookings.checkOut), 'MMM dd, yyyy')}</div>
        </div>
        <div className="glass-card p-5 bg-gradient-to-br from-primary/20 to-pink-500/10 border-primary/30">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
            </svg>
            Total Price
          </div>
          <div className="text-3xl font-extrabold text-gradient">${bookings.price}</div>
          <div className="text-xs text-gray-500 mt-1">{nights} nights × ${Math.round(bookings.price / (nights || 1))}/night</div>
        </div>
      </div>

      {/* Guest Info */}
      <div className="glass-card p-5 mb-8 animate-fade-in-up" style={{ animationDelay: '250ms' }}>
        <h3 className="text-lg font-bold text-gray-100 mb-3">Guest Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Name</div>
            <div className="text-gray-200 font-medium mt-1">{bookings.name}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Phone</div>
            <div className="text-gray-200 font-medium mt-1">{bookings.phone}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Guests</div>
            <div className="text-gray-200 font-medium mt-1">{bookings.numberOfGuests || 1}</div>
          </div>
        </div>
      </div>

      {/* Photo Gallery */}
      <div className="relative rounded-3xl overflow-hidden mb-8 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[350px]">
          {bookings.photos?.[0] && (
            <div className="col-span-2 row-span-2 cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
              <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={bookings.photos[0]} alt="" />
            </div>
          )}
          {bookings.photos?.[1] && (
            <div className="cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
              <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={bookings.photos[1]} alt="" />
            </div>
          )}
          {bookings.photos?.[2] && (
            <div className="cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
              <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={bookings.photos[2]} alt="" />
            </div>
          )}
          {[3, 4].map(i => bookings.photos?.[i] ? (
            <div key={i} className="cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
              <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={bookings.photos[i]} alt="" />
            </div>
          ) : <div key={i} className="bg-gray-800" />)}
        </div>
        <button onClick={() => setShowAllPhotos(true)}
          className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 bg-gray-900/80 backdrop-blur-sm text-white rounded-xl border border-gray-600 hover:bg-gray-800 transition-all text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
          Show all photos
        </button>
      </div>

      {/* Cancel Booking */}
      {!tripEnded && (
        <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          {showCancel ? (
            <div className="glass-card p-6 border-red-500/30 text-center">
              <h3 className="text-lg font-bold text-gray-100 mb-2">Cancel this booking?</h3>
              <p className="text-gray-400 text-sm mb-4">This action cannot be undone. Your booking will be permanently removed.</p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => setShowCancel(false)}
                  className="px-6 py-2 glass-card text-gray-300 hover:text-white transition-all">
                  Keep booking
                </button>
                <button onClick={handleCancel} disabled={cancelling}
                  className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-2xl transition-all disabled:opacity-50">
                  {cancelling ? 'Cancelling...' : 'Yes, cancel booking'}
                </button>
              </div>
            </div>
          ) : (
            <button onClick={() => setShowCancel(true)}
              className="w-full py-3 text-red-400 border border-red-500/20 rounded-2xl hover:bg-red-500/10 transition-all text-sm">
              Cancel booking
            </button>
          )}
        </div>
      )}
    </div>
  );
}