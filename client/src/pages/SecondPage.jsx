import { useEffect, useState } from "react";
import { useContext } from "react";
import { useParams, Link } from "react-router-dom"
import { UserContext } from "../UserContext.jsx";

export function SecondPage() {
    const { id } = useParams();
    const { ready, user } = useContext(UserContext);
    const [place, setPlace] = useState([]);
    const vite=import.meta.env.VITE_API_URL;

    useEffect(() => {
        fetch(`${vite}/places`)
            .then(response => {
                if (!response.ok) throw new Error('Failed to fetch places');
                return response.json();
            })
            .then(data => setPlace(data))
            .catch(err => console.error(err));
    }, []);

    if (!place) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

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
                <Link className="inline-flex gap-1 py-2 px-6 bg-gray-800 border border-gray-700 text-gray-300 rounded-full hover:bg-gray-700 transition-all" to={`/account/showbookings/${user?.name}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                    My bookings
                </Link>
                <Link className="inline-flex gap-1 py-2 px-6 bg-gradient-to-r from-primary to-pink-600 text-white rounded-full shadow-lg shadow-primary/30" to={'/account/places'}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819" />
                    </svg>
                    My accommodations
                </Link>
            </div>

            {/* Add new place button */}
            <div className="text-center mb-8">
                <Link className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-pink-600 text-white py-3 px-8 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/40 transition-all" to={'/account/places/new'}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    Add new place
                </Link>
            </div>

            {/* Places list */}
            <div className="max-w-4xl mx-auto px-4 space-y-4">
                {place.length > 0 && place.map((places, i) => (
                    <Link key={places._id} to={`/account/places/${places._id}`}
                        className="flex gap-4 glass-card overflow-hidden group animate-fade-in-up"
                        style={{ animationDelay: `${i * 80}ms` }}>
                        <div className="w-48 shrink-0 overflow-hidden">
                            {places.photos.length > 0 && (
                                <img className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-500" src={places.photos[0]} alt="" />
                            )}
                        </div>
                        <div className="py-4 pr-4">
                            <h2 className="text-xl font-bold text-gray-100 group-hover:text-primary transition-colors">{places.title}</h2>
                            <p className="text-sm text-gray-400 mt-2 line-clamp-3">{places.description}</p>
                            <div className="mt-2 text-gradient font-bold">${places.price} <span className="text-gray-500 font-normal text-sm">per night</span></div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}