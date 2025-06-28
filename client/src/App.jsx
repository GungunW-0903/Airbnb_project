import { Route , Routes } from 'react-router-dom';
import './App.css';
import IndexPage from './pages/IndexPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import Layout from './Layout.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
// import AccountPage from "./pages/AccountPage.jsx";
function App() {
 

  return (
    <Routes>
      <Route path="/" element={<Layout />} >
      
      
      <Route index element={<IndexPage />} />
      <Route path='/Login' element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage/>}/>
      {/* <Route path='/account' element={<AccountPage/>}/> */}
      </Route>
    </Routes>

    
      
   
  )
}

export default App
