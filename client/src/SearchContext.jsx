import { createContext, useState } from "react";

export const SearchContext = createContext({});

export function SearchContextProvider({ children }) {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  function clearSearch() {
    setLocation('');
    setCheckIn('');
    setCheckOut('');
    setGuests(1);
  }

  return (
    <SearchContext.Provider value={{
      location, setLocation,
      checkIn, setCheckIn,
      checkOut, setCheckOut,
      guests, setGuests,
      clearSearch,
    }}>
      {children}
    </SearchContext.Provider>
  );
}
