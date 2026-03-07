import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { differenceInCalendarDays } from "date-fns";
import BookingWidget from "./BookingWidget";


const VITE_API=import.meta.env.VITE_API_URL;
const PERK_ICONS = {
    wifi: { label: "Wi-Fi", icon: "M8.288 15.038a5.25 5.25 0 0 1 7.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0Z" },
    parking: { label: "Free parking", icon: "M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" },
    tv: { label: "TV", icon: "M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125Z" },
    pets: { label: "Pets allowed", icon: "M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" },
    entrance: { label: "Private entrance", icon: "M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" },
    kitchen: { label: "Kitchen", icon: "M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-1.5.75a3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0L3 16.5m18-4.5H3" },
};

export function AnotherPage() {
    const { id } = useParams();
    const [place, setPlace] = useState(null);
    const [showAllPhotos, setShowAllPhotos] = useState(false);
    const [saved, setSaved] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        fetch(`${VITE_API}/places/${id}`)
            .then(response => {
                if (!response.ok) throw new Error('Failed to fetch place');
                return response.json();
            })
            .then(data => setPlace(data))
            .catch(err => console.error(err));
    }, [id]);

    if (!place) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    function handleShare() {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    // Full-screen photo gallery overlay
    if (showAllPhotos) {
        return (
            <div className="fixed inset-0 z-50 bg-gray-900/95 backdrop-blur-sm overflow-y-auto">
                <div className="max-w-4xl mx-auto p-6">
                    <div className="flex items-center justify-between mb-6 sticky top-0 z-10 py-4">
                        <h2 className="text-2xl font-bold text-gray-100">Photos of {place.title}</h2>
                        <button onClick={() => setShowAllPhotos(false)}
                            className="flex items-center gap-2 px-4 py-2 glass-card text-gray-200 hover:text-white transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>
                            Close
                        </button>
                    </div>
                    <div className="space-y-4">
                        {place?.photos?.length > 0 && place.photos.map((photo, i) => (
                            <img key={i} className="w-full rounded-2xl animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }} src={photo} alt="" />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 pb-16 animate-fade-in">
            {/* Title & Actions */}
            <div className="flex items-start justify-between mt-6 mb-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-100 animate-fade-in-up">{place.title}</h1>
                    <a className="inline-flex items-center gap-1 mt-2 text-gray-400 hover:text-primary transition-colors"
                        target="_blank" href={'https://maps.google.com/?q=' + place.address}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                        </svg>
                        {place.address}
                    </a>
                </div>
                <div className="flex gap-2 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    <button onClick={handleShare}
                        className="flex items-center gap-2 px-4 py-2 glass-card text-gray-300 hover:text-white text-sm transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
                        </svg>
                        {copied ? 'Copied!' : 'Share'}
                    </button>
                    <button onClick={() => setSaved(!saved)}
                        className={`flex items-center gap-2 px-4 py-2 glass-card text-sm transition-all ${saved ? 'text-primary' : 'text-gray-300 hover:text-white'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                        {saved ? 'Saved' : 'Save'}
                    </button>
                </div>
            </div>

            {/* Photo Gallery */}
            <div className="relative rounded-3xl overflow-hidden mb-8 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                {place.photos?.length === 1 && (
                    <div className="h-[420px] cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                        <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[0]} alt="" />
                    </div>
                )}

                {place.photos?.length === 2 && (
                    <div className="grid grid-cols-2 gap-2 h-[420px]">
                        {place.photos.map((photo, i) => (
                            <div key={i} className="cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                                <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={photo} alt="" />
                            </div>
                        ))}
                    </div>
                )}

                {place.photos?.length === 3 && (
                    <div className="grid grid-cols-3 grid-rows-2 gap-2 h-[420px]">
                        <div className="col-span-2 row-span-2 cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[0]} alt="" />
                        </div>
                        <div className="cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[1]} alt="" />
                        </div>
                        <div className="cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[2]} alt="" />
                        </div>
                    </div>
                )}

                {place.photos?.length === 4 && (
                    <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[420px]">
                        <div className="col-span-2 row-span-2 cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[0]} alt="" />
                        </div>
                        <div className="cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[1]} alt="" />
                        </div>
                        <div className="cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[2]} alt="" />
                        </div>
                        <div className="col-span-2 cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[3]} alt="" />
                        </div>
                    </div>
                )}

                {place.photos?.length >= 5 && (
                    <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[420px]">
                        <div className="col-span-2 row-span-2 cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[0]} alt="" />
                        </div>
                        <div className="cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[1]} alt="" />
                        </div>
                        <div className="cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[2]} alt="" />
                        </div>
                        <div className="cursor-pointer overflow-hidden" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[3]} alt="" />
                        </div>
                        <div className="cursor-pointer overflow-hidden relative" onClick={() => setShowAllPhotos(true)}>
                            <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src={place.photos[4]} alt="" />
                            {place.photos.length > 5 && (
                                <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center text-white font-bold text-lg">
                                    +{place.photos.length - 5} more
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {(!place.photos || place.photos.length === 0) && (
                    <div className="h-[420px] bg-gray-800 rounded-3xl flex items-center justify-center">
                        <div className="text-center text-gray-500">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mx-auto mb-3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                            </svg>
                            No photos available
                        </div>
                    </div>
                )}

                {place.photos?.length > 0 && (
                    <button onClick={() => setShowAllPhotos(true)}
                        className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 bg-gray-900/80 backdrop-blur-sm text-white rounded-xl border border-gray-600 hover:bg-gray-800 transition-all text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                        </svg>
                        Show all photos ({place.photos.length})
                    </button>
                )}
            </div>

            {/* Content + Booking Widget */}
            <div className="grid md:grid-cols-[3fr_2fr] gap-8">
                {/* Left Column: Details */}
                <div className="space-y-8">
                    {/* Description */}
                    <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                        <h2 className="text-xl font-bold text-gray-100 mb-3">About this place</h2>
                        <p className="text-gray-300 leading-relaxed">{place.description}</p>
                    </div>

                    {/* Quick Info */}
                    <div className="grid grid-cols-3 gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                        <div className="glass-card p-4 text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mx-auto text-primary mb-2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                            <div className="text-sm text-gray-400">Check-in</div>
                            <div className="font-bold text-gray-100">{place.checkIn}:00</div>
                        </div>
                        <div className="glass-card p-4 text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mx-auto text-primary mb-2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                            <div className="text-sm text-gray-400">Check-out</div>
                            <div className="font-bold text-gray-100">{place.checkOut}:00</div>
                        </div>
                        <div className="glass-card p-4 text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mx-auto text-primary mb-2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                            </svg>
                            <div className="text-sm text-gray-400">Max guests</div>
                            <div className="font-bold text-gray-100">{place.maxGuests}</div>
                        </div>
                    </div>

                    {/* What this place offers (Perks) */}
                    {place.perks?.length > 0 && (
                        <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                            <h2 className="text-xl font-bold text-gray-100 mb-4">What this place offers</h2>
                            <div className="grid grid-cols-2 gap-3">
                                {place.perks.map((perk, i) => {
                                    const perkData = PERK_ICONS[perk] || { label: perk, icon: "M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" };
                                    return (
                                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-800/50 border border-gray-700/50">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary shrink-0">
                                                <path strokeLinecap="round" strokeLinejoin="round" d={perkData.icon} />
                                            </svg>
                                            <span className="text-gray-300 text-sm capitalize">{perkData.label}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Extra Info */}
                    {place.extraInfo && (
                        <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                            <h2 className="text-xl font-bold text-gray-100 mb-3">Things to know</h2>
                            <p className="text-gray-400 text-sm leading-relaxed">{place.extraInfo}</p>
                        </div>
                    )}
                </div>

                {/* Right Column: Booking Widget (sticky) */}
                <div className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                    <div className="md:sticky md:top-24">
                        <BookingWidget />
                    </div>
                </div>
            </div>
        </div>
    );
}