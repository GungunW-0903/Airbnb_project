import {Link} from "react-router-dom";
import {useState} from "react";
import axios from "axios";


export default function LoginPage(){
    const [email, setEmail] =useState('');
     const [password,setPassword]=useState('');
     async function handleLoginSubmit(ev){
        ev.preventDefault();
        try{
            await axios.post('http://127.0.0.1:8080/login',{
                email,
                password
            })
            alert('Login successful');
        } catch(e){
            alert('Login failed');
        }
    }
    
    return (
        <div className="mt-4 grow flex items-center justify-around">
            <div className="mb-64">
            <h1 className="text-4xl text-center mb-4">Login</h1>
            <form action="POST" className="max-w-md mx-auto border" onSubmit={handleLoginSubmit}>
               
               <input type="email" placeholder="your@email.com" className="w-full border my-1 py-2 px-3 rounded-2xl" value={email} onChange={ev=>setEmail(ev.target.value)} />
               <input type="password" placeholder="password" className="w-full border my-1 py-2 px-3 rounded-2xl" value={password} onChange={ev=>setPassword(ev.target.value)} />
               <button className="bg-primary p-2 w-full text-white rounded-2xl">Login</button>
               <div className="text-center py-2 text-gray-500">
                <div>Don't have an account yet?
                    <Link className="underline text-black" to= {'/register'}>Register now</Link>
                </div>
               </div>


            </form>
        </div>
        </div>
    )
}