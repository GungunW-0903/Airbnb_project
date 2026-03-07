import { useState, useEffect, useContext } from "react";
import { useParams, Navigate } from "react-router-dom";
import { differenceInCalendarDays } from "date-fns";
import { UserContext } from "../UserContext.jsx";
import { SearchContext } from "../SearchContext.jsx";

export default function BookingWidget() {
    const { user } = useContext(UserContext);
    const { location: searchLocation, checkIn: searchCheckIn, checkOut: searchCheckOut, guests: searchGuests } = useContext(SearchContext);
    const { id } = useParams();
    const [place, setPlace] = useState(null);
    const [checkIn, setCheckIn] = useState(searchCheckIn || '');
    const [checkOut, setCheckOut] = useState(searchCheckOut || '');
    const [numberOfGuests, setNumberOfGuests] = useState(searchGuests || 1);
    const [name, setName] = useState(user?.name || '');
    const [phone, setPhone] = useState('');
    const [redirect, setRedirect] = useState('');
    const [bookingId, setBookingId] = useState(null);

    const vite=import.meta.env.VITE_API_URL;

    let numberOfNights = 0;
    if (checkIn && checkOut) {
        numberOfNights = differenceInCalendarDays(new Date(checkOut), new Date(checkIn));
    }

    useEffect(() => {
        fetch(`${vite}/places/${id}`)
            .then(response => {
                if (!response.ok) throw new Error('Failed to fetch place');
                return response.json();
            })
            .then(data => setPlace(data))
            .catch(err => console.error(err));
    }, [id]);

    if (!place) return <div className="text-gray-400 text-center py-10">Loading...</div>;

    async function bookThisPlace() {
        if (!place) return;
        const response = await fetch(`${vite}/bookings`, {
            method: "POST",
            body: JSON.stringify({
                checkIn, checkOut, numberOfGuests, name, phone,
                place: place._id, photos: place.photos,
                price: numberOfNights * place.price,
                title: place.title, address: place.address
            }),
            headers: {
                "Content-type": "application/json; charset=UTF-8"
            }
        });
        if (!response.ok) throw new Error('Failed to create booking');
        const data = await response.json();
        console.log(data);
        setBookingId(data.place);
        setRedirect(true);
    }

    if (redirect) {
        return <Navigate to={`/account/showbookings/${user?.name || name}`} />;
    }

    return (
        <div>
            <div className="glass-card max-w-md mx-auto p-6">
                <div className="text-2xl text-center font-semibold text-gray-100">
                    Price: <span className="text-gradient">${place.price}</span> / per night
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm text-gray-400 mb-1 block">Check in</label>
                        <input type="date" value={checkIn}
                            onChange={ev => setCheckIn(ev.target.value)} />
                    </div>
                    <div>
                        <label className="text-sm text-gray-400 mb-1 block">Check out</label>
                        <input type="date" value={checkOut}
                            onChange={ev => setCheckOut(ev.target.value)} />
                    </div>
                </div>

                <div className="mt-4">
                    <label className="text-sm text-gray-400 mb-1 block">Number of guests</label>
                    <input type="number" value={numberOfGuests}
                        onChange={ev => setNumberOfGuests(ev.target.value)} />
                </div>

                {numberOfNights > 0 && (
                    <div className="mt-4 space-y-3 animate-fade-in">
                        <div>
                            <label className="text-sm text-gray-400 mb-1 block">Your full name</label>
                            <input type="text" placeholder="John Doe" value={name}
                                onChange={ev => setName(ev.target.value)} />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 mb-1 block">Phone number</label>
                            <input type="tel" value={phone}
                                onChange={ev => setPhone(ev.target.value)} />
                        </div>

                        <button type="button"
                            className="w-full mt-2 bg-gradient-to-r from-primary to-pink-600 text-white font-semibold rounded-2xl py-3 hover:shadow-lg hover:shadow-primary/40 transition-all duration-300"
                            onClick={bookThisPlace}>
                            Book this place&nbsp;
                            {numberOfNights > 0 && (
                                <span className="font-bold">${numberOfNights * place.price}</span>
                            )}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}