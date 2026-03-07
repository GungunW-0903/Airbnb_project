import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { differenceInCalendarDays, format } from "date-fns";
import { UserContext } from "../UserContext.jsx";
import PlaceImg from "../PlaceImg.jsx";
const vite=import.meta.env.VITE_API_URL;
export function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const { name } = useParams();
  const { ready, user } = useContext(UserContext);

  useEffect(() => {
    fetch(`${vite}/showbookings/${name}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch bookings');
        return res.json();
      })
      .then(data => setBookings(data))
      .catch(err => console.error(err));
  }, [name]);

  return (
    <div className="animate-fade-in">
      {/* Navigation tabs */}
      <div className="w-full flex justify-center mt-8 gap-2 mb-8">
        <Link className="inline-flex gap-1 py-2 px-6 bg-gray-800 border border-gray-700 text-gray-300 rounded-full hover:bg-gray-700 transition-all" to={'/account'}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
          </svg>
          My profile
        </Link>
        <Link className="inline-flex gap-1 py-2 px-6 bg-gradient-to-r from-primary to-pink-600 text-white rounded-full shadow-lg shadow-primary/30" to={`/account/showbookings/${user?.name || name}`}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
          My bookings
        </Link>
        <Link className="inline-flex gap-1 py-2 px-6 bg-gray-800 border border-gray-700 text-gray-300 rounded-full hover:bg-gray-700 transition-all" to={'/account/places'}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819" />
          </svg>
          My accommodations
        </Link>
      </div>

      {/* Bookings list */}
      <div className="max-w-4xl mx-auto px-4 space-y-4">
        {bookings.length === 0 && (
          <div className="text-center py-16 text-gray-500 animate-fade-in">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mx-auto mb-4 text-gray-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5" />
            </svg>
            No bookings found. Start exploring and book your next stay!
          </div>
        )}

        {bookings.map((b, i) => (
          <Link
            to={`/account/bookings/${b._id}`}
            className="flex gap-4 glass-card overflow-hidden animate-fade-in-up group"
            style={{ animationDelay: `${i * 100}ms` }}
            key={i}>
            <div className="w-48 shrink-0">
              {b.photos && b.photos[0] && (
                <img className="object-cover aspect-square w-full h-full group-hover:scale-105 transition-transform duration-500" src={b.photos[0]} alt="" />
              )}
            </div>
            <div className="py-4 pr-4 grow">
              <h2 className="text-xl font-bold text-gray-100 group-hover:text-primary transition-colors">{b.title}</h2>

              <div className="flex gap-2 items-center border-t border-gray-700 mt-2 py-2 text-gray-300">
                <div className="flex gap-1 items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5" />
                  </svg>
                  {format(new Date(b.checkIn), 'yyyy-MM-dd')}
                </div>
                <span className="text-gray-500">&rarr;</span>
                <div className="flex gap-1 items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5" />
                  </svg>
                  {format(new Date(b.checkOut), 'yyyy-MM-dd')}
                </div>
              </div>

              <div className="mt-1 flex items-center gap-4 text-gray-300">
                <div className="flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 text-gray-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                  </svg>
                  <span>{differenceInCalendarDays(new Date(b.checkOut), new Date(b.checkIn))} nights</span>
                </div>
                <div className="flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 text-gray-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                  </svg>
                  <span className="font-semibold text-gradient">Total: ${b.price}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}