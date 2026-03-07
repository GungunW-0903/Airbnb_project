import { Link, useParams, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

export function PlacesPage() {
   const { action } = useParams();
   const [title, setTitle] = useState('');
   const [address, setAddress] = useState('');
   const [addedPhotos, setaddedPhotos] = useState([]);
   const [photoLink, setPhotoLink] = useState('');
   const [description, setDescription] = useState('');
   const [perks, setPerks] = useState([]);
   const [extraInfo, setExtraInfo] = useState('');
   const [checkIn, setCheckIn] = useState('');
   const [checkOut, setCheckOut] = useState('');
   const [maxGuests, setMaxGuests] = useState(1);
   const [redirect, setRedirect] = useState(false);
   const [price, setPrice] = useState(100);
    const vite=import.meta.env.VITE_API_URL;

   useEffect(() => {
      if (action === 'new') return;
      fetch(`${vite}/places/${action}`)
         .then(response => {
            if (!response.ok) throw new Error('Failed to fetch place');
            return response.json();
         })
         .then(data => {
            setTitle(data.title);
            setAddress(data.address);
            setaddedPhotos(data.photos || []);
            setDescription(data.description);
            setPerks(data.perks || []);
            setExtraInfo(data.extraInfo);
            setCheckIn(data.checkIn);
            setCheckOut(data.checkOut);
            setMaxGuests(data.maxGuests);
            setPrice(data.price || 100);
         });
   }, [action]);

   function handleCbClick(ev) {
      const { checked, name } = ev.currentTarget;
      if (checked) {
         setPerks(prev => [...prev, name]);
      } else {
         setPerks(prev => prev.filter(p => p !== name));
      }
   }

   function removePhoto(link) {
      setaddedPhotos(prev => prev.filter(p => p !== link));
   }

   async function addNewPlace(ev) {
      ev.preventDefault();
      const cleanedPhotos = addedPhotos.filter(p => p && p.trim() !== '');
      const placeData = { title, address, addedPhotos: cleanedPhotos, description, perks, extraInfo, checkIn, checkOut, maxGuests, price };
      try {
         const response = await fetch(`${vite}/places`, {
            method: "POST",
            body: JSON.stringify({ ...placeData }),
            headers: { "Content-type": "application/json; charset=UTF-8" }
         });
         if (!response.ok) throw new Error('Failed to create place');
      } catch (err) {
         console.log("POST failed", err);
      }
      setRedirect(true);
   }

   if (redirect) {
      return <Navigate to={'/account/places'} />;
   }

   const perksList = [
      { name: "wifi", label: "Wi-Fi", icon: "M8.288 15.038a5.25 5.25 0 0 1 7.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0Z" },
      { name: "parking", label: "Free parking", icon: "M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" },
      { name: "tv", label: "TV", icon: "M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125Z" },
      { name: "radio", label: "Radio", icon: "m3.75 7.5 16.5-4.125M12 6.75c-2.708 0-5.363.224-7.948.655C2.999 7.58 2.25 8.507 2.25 9.574v9.176A2.25 2.25 0 0 0 4.5 21h15a2.25 2.25 0 0 0 2.25-2.25V9.574c0-1.067-.75-1.994-1.802-2.169A48.329 48.329 0 0 0 12 6.75Z" },
      { name: "pets", label: "Pets allowed", icon: "M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" },
      { name: "entrance", label: "Private entrance", icon: "M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" },
   ];

   return (
      <div className="max-w-4xl mx-auto px-4 pb-16 animate-fade-in">
         <h1 className="text-3xl font-extrabold text-gray-100 mt-6 mb-6 animate-fade-in-up">
            {action === 'new' ? (
               <><span className="text-gradient">Add</span> a new place</>
            ) : (
               <><span className="text-gradient">Edit</span> your place</>
            )}
         </h1>

         <form onSubmit={addNewPlace} className="space-y-6">
            {/* Title */}
            <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
               <h2 className="text-lg font-bold text-gray-100 mb-1">Title</h2>
               <p className="text-sm text-gray-500 mb-3">Short and catchy, like an advertisement</p>
               <input type="text" value={title} onChange={ev => setTitle(ev.target.value)} placeholder="My lovely apartment" />
            </div>

            {/* Address */}
            <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
               <h2 className="text-lg font-bold text-gray-100 mb-1">Address</h2>
               <p className="text-sm text-gray-500 mb-3">Where is your place located?</p>
               <input type="text" value={address} onChange={ev => setAddress(ev.target.value)} placeholder="123 Main St, City, Country" />
            </div>

            {/* Photos */}
            <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
               <h2 className="text-lg font-bold text-gray-100 mb-1">Photos</h2>
               <p className="text-sm text-gray-500 mb-3">Add up to 5 photos for a great listing. More photos = more bookings!</p>

               {/* 5 dedicated photo URL inputs */}
               <div className="space-y-3 mb-4">
                  {[0, 1, 2, 3, 4].map((idx) => (
                     <div key={idx} className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-sm font-bold ${
                           addedPhotos[idx] ? 'bg-primary/20 text-primary' : 'bg-gray-700/50 text-gray-500'
                        }`}>
                           {idx + 1}
                        </div>
                        <input
                           type="text"
                           value={addedPhotos[idx] || ''}
                           onChange={(ev) => {
                              const newPhotos = [...addedPhotos];
                              if (ev.target.value) {
                                 newPhotos[idx] = ev.target.value;
                              } else {
                                 newPhotos[idx] = '';
                              }
                              setaddedPhotos(newPhotos);
                           }}
                           placeholder={idx === 0 ? 'Main cover photo URL (required)' : `Photo ${idx + 1} URL`}
                           className="flex-1"
                        />
                        {addedPhotos[idx] && (
                           <button
                              type="button"
                              onClick={() => {
                                 const newPhotos = [...addedPhotos];
                                 newPhotos.splice(idx, 1);
                                 setaddedPhotos(newPhotos);
                              }}
                              className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center shrink-0 transition-colors">
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                 <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                              </svg>
                           </button>
                        )}
                     </div>
                  ))}
               </div>

               {/* Extra photo link (for more than 5) */}
               <div className="flex gap-2">
                  <input type="text" value={photoLink} onChange={ev => setPhotoLink(ev.target.value)} placeholder="Add extra photo via URL" className="flex-1" />
                  <button type="button" onClick={() => { if (photoLink) { setaddedPhotos([...addedPhotos, photoLink]); setPhotoLink(''); } }}
                     className="px-6 py-2 bg-gradient-to-r from-primary to-pink-600 text-white rounded-2xl font-semibold hover:shadow-lg hover:shadow-primary/40 transition-all shrink-0">
                     Add
                  </button>
               </div>

               {/* Photo preview grid */}
               {addedPhotos.filter(Boolean).length > 0 && (
                  <div className="mt-4">
                     <p className="text-xs text-gray-500 mb-2">{addedPhotos.filter(Boolean).length} photo{addedPhotos.filter(Boolean).length !== 1 ? 's' : ''} added — preview:</p>
                     <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                        {addedPhotos.filter(Boolean).map((link, i) => (
                           <div className="relative group" key={link + i}>
                              <img className="h-28 w-full rounded-xl object-cover border-2 border-transparent group-hover:border-primary/50 transition-all" src={link} alt={`Photo ${i+1}`} />
                              {i === 0 && (
                                 <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-primary/90 text-white text-[10px] font-bold rounded-md">COVER</div>
                              )}
                              <button type="button" onClick={() => removePhoto(link)}
                                 className="absolute top-1 right-1 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500">
                                 ✕
                              </button>
                           </div>
                        ))}
                     </div>
                  </div>
               )}
            </div>

            {/* Description */}
            <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '250ms' }}>
               <h2 className="text-lg font-bold text-gray-100 mb-1">Description</h2>
               <p className="text-sm text-gray-500 mb-3">Describe your place in detail</p>
               <textarea value={description} onChange={ev => setDescription(ev.target.value)} rows={5} className="w-full" />
            </div>

            {/* Perks */}
            <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
               <h2 className="text-lg font-bold text-gray-100 mb-1">Perks</h2>
               <p className="text-sm text-gray-500 mb-3">Select all amenities your place offers</p>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {perksList.map(perk => (
                     <label key={perk.name}
                        className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all border ${perks.includes(perk.name) ? 'border-primary bg-primary/10 text-primary' : 'border-gray-700 bg-gray-800/50 text-gray-300 hover:border-gray-600'}`}>
                        <input type="checkbox" checked={perks.includes(perk.name)} name={perk.name} onChange={handleCbClick} className="hidden" />
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 shrink-0">
                           <path strokeLinecap="round" strokeLinejoin="round" d={perk.icon} />
                        </svg>
                        <span className="font-medium">{perk.label}</span>
                        {perks.includes(perk.name) && (
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 ml-auto">
                              <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                           </svg>
                        )}
                     </label>
                  ))}
               </div>
            </div>

            {/* Extra Info */}
            <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '350ms' }}>
               <h2 className="text-lg font-bold text-gray-100 mb-1">Extra Info</h2>
               <p className="text-sm text-gray-500 mb-3">House rules, etc.</p>
               <textarea value={extraInfo} onChange={ev => setExtraInfo(ev.target.value)} rows={3} className="w-full" />
            </div>

            {/* Check in/out & Pricing */}
            <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
               <h2 className="text-lg font-bold text-gray-100 mb-1">Check-in & Check-out</h2>
               <p className="text-sm text-gray-500 mb-4">Set your times and pricing</p>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                     <label className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Check-in time</label>
                     <input type="text" value={checkIn} onChange={ev => setCheckIn(ev.target.value)} placeholder="14" />
                  </div>
                  <div>
                     <label className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Check-out time</label>
                     <input type="text" value={checkOut} onChange={ev => setCheckOut(ev.target.value)} placeholder="11" />
                  </div>
                  <div>
                     <label className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Max guests</label>
                     <input type="number" value={maxGuests} onChange={ev => setMaxGuests(ev.target.value)} />
                  </div>
                  <div>
                     <label className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Price per night ($)</label>
                     <input type="number" value={price} onChange={ev => setPrice(ev.target.value)} />
                  </div>
               </div>
            </div>

            {/* Save button */}
            <button className="w-full py-4 bg-gradient-to-r from-primary to-pink-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all animate-fade-in-up" style={{ animationDelay: '450ms' }}>
               {action === 'new' ? 'Publish your place' : 'Save changes'}
            </button>
         </form>
      </div>
   );
}
