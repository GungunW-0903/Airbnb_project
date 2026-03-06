import { useContext } from "react";
import { UserContext } from "../UserContext.jsx";
import { Link, useParams } from "react-router-dom";

export default function AccountPage() {
    const { ready, user } = useContext(UserContext);
    let { subpage } = useParams();
    if (subpage === undefined) {
        subpage = 'profile';
    }

    function logout() {
        localStorage.removeItem('user');
        window.location.replace('/');
    }

    return (
        <div className="animate-fade-in">
            {/* Navigation tabs */}
            <nav className="w-full flex justify-center mt-8 gap-2 mb-8">
                <Link className="inline-flex gap-1 py-2 px-6 bg-gradient-to-r from-primary to-pink-600 text-white rounded-full shadow-lg shadow-primary/30" to={'/account'}>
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
                <Link className="inline-flex gap-1 py-2 px-6 bg-gray-800 border border-gray-700 text-gray-300 rounded-full hover:bg-gray-700 transition-all" to={'/account/places'}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819" />
                    </svg>
                    My accommodations
                </Link>
            </nav>

            {subpage === 'profile' && user && (
                <div className="max-w-lg mx-auto animate-fade-in-up">
                    <div className="glass-card p-8 text-center">
                        {/* Avatar */}
                        <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-2 border-primary/50">
                            <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}&backgroundColor=F5385D`} alt="avatar" className="w-full h-full object-cover" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-100">{user.name}</h2>
                        <p className="text-gray-400 mt-1">{user.email}</p>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <Link to={`/account/showbookings/${user.name}`} className="glass-card p-4 text-center hover:border-primary/30 transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mx-auto text-primary mb-2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5" />
                                </svg>
                                <div className="text-sm text-gray-300">My Bookings</div>
                            </Link>
                            <Link to="/account/places" className="glass-card p-4 text-center hover:border-primary/30 transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mx-auto text-primary mb-2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819" />
                                </svg>
                                <div className="text-sm text-gray-300">My Places</div>
                            </Link>
                        </div>

                        <button onClick={logout} className="mt-6 w-full py-3 bg-red-600/20 border border-red-500/30 text-red-400 rounded-2xl hover:bg-red-600/30 transition-all font-semibold">
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}