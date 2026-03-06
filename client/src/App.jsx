import { Route, Routes } from 'react-router-dom';
import './App.css';
import IndexPage from './pages/IndexPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import Layout from './Layout.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import AccountPage from "./pages/AccountPage.jsx";
import { PlacesPage } from './pages/PlacesPage.jsx';
import {BookingsPage} from './pages/BookingsPage.jsx';
// import {FormPage} from './pages/FormPage.jsx';
import {BookingPage} from './pages/BookingPage.jsx';
import {SecondPage} from './pages/SecondPage.jsx'
import axios from "axios";
import {SingleBooking} from './pages/SingleBooking.jsx';
import { UserContextProvider } from "./UserContext.jsx";
import {AnotherPage} from './pages/AnotherPage.jsx';
import { SearchContextProvider } from "./SearchContext.jsx";

axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
axios.defaults.withCredentials = true;
function App() {


  return (
    // <UserContextProvider>
    //   <Routes>
    //     <Route path="/" element={<Layout />} >


    //       <Route index element={<IndexPage />} />
    //       <Route path='/Login' element={<LoginPage />} />
    //       <Route path="/register" element={<RegisterPage />} />
    //       <Route path='/account/:subpage?' element={<AccountPage />} />
    //       <Route path='/account/:subpage/:action' element={<AccountPage />} />
    //       {/* <Route path='/account/places' element={<AccountPage />} />
    //       <Route path='/account/places/:action' element={<AccountPage />} /> */}
    //       <Route path='/account/:subpage' element={<PlacesPage />} />
    //       <Route path='/account/places/:id' element={<PlacesPage />} />
    //       <Route path='/places/:id' element={<PlacePage/>} />

    //     </Route>
    //   </Routes>
    // </UserContextProvider>
   <UserContextProvider>
    <SearchContextProvider>
      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index element={<IndexPage />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/register' element={<RegisterPage />} />

          {/* Account main/profile page */}
          <Route path='/account' element={<AccountPage />} />
          <Route path='/account/profile' element={<AccountPage />} />

          {/* Places management */}
          <Route path='/account/places' element={<SecondPage />} />
          <Route path='/account/places/:action' element={<PlacesPage />} /> /
    

          {/* Single place public page */}
          <Route path='/places/:id' element={<AnotherPage />} />
          <Route path='/account/showbookings/:name' element={<BookingsPage /> }  />
          <Route path='/account/singleBooking/:id' element={<SingleBooking/>} />
          <Route path='/account/bookings/:id' element={<BookingPage />} />

        </Route>
      </Routes>
    </SearchContextProvider>
    </UserContextProvider>
  )


  // )
   








}

export default App
