import {Link} from "react-router-dom";
import {useState} from "react";
import axios from "axios";

export default function RegisterPage(){
    const[name,setName]=useState('');
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    async function registerUser(ev){
        ev.preventDefault();
        
        fetch("http://127.0.0.1:8080/api/register", {
    
    // Adding method type
    method: "POST",
    
    // Adding body or contents to send
    body: JSON.stringify({
        name:name,
        email:email,
        pass:password
    }),
    
    // Adding headers to the request
    headers: {
        "Content-type": "application/json; charset=UTF-8"
    }
})

// Converting to JSON
.then(response => response.json())

// Displaying results to console
.then(json => console.log(json));



//         try{
//        await axios.post("http://127.0.0.1:8080/api/register",{
//             name,
//             email,
//             password,
//         })
//         // .then((res)=>{
//         //     console.log(res)
//         // })
//         // .catch((err)=>{
//         //     console.log(err)
//         // })
//         alert('Registration successful.Now you can log in');
// } catch(e){
//     alert('Registration failed.please try again later');
// }
    }

    return(
       <div className="mt-4 grow flex items-center justify-around">
            <div className="mb-64">
            <h1 className="text-4xl text-center mb-4">Register</h1>
            <form action="POST" className="max-w-md mx-auto border" onSubmit={registerUser}>
                <input type="text" placeholder="Alice Eve" className="w-full border my-1 py-2 px-3 rounded-2xl" value={name} onChange={ev=>setName(ev.target.value)} />
               <input type="email" placeholder="your@email.com" className="w-full border my-1 py-2 px-3 rounded-2xl" value={email} onChange={ev => setEmail(ev.target.value)}   />
               <input type="password" placeholder="password" className="w-full border my-1 py-2 px-3 rounded-2xl" value={password} onChange={ev=> setPassword(ev.target.value)}   />
               <input type="submit" value="Login" className="bg-primary p-2 w-full text-white rounded-2xl" />
               {/* <button  className="bg-primary p-2 w-full text-white rounded-2xl" type="submit">Login</button> */}
               <div className="text-center py-2 text-gray-500">
                <div>Already a member?
                    <Link className="underline text-black" to= {'/Login'}>Login</Link>
                </div>
               </div>


            </form>
        </div>
        </div>
    )
        
}