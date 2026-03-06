import {createContext,useEffect,useState} from "react";

export const UserContext=createContext({});
export  function UserContextProvider({children}){
     const [user,setUser]=useState(()=>{
        const stored =localStorage.getItem('user');
        return stored ? JSON.parse(stored) :null;
     })
     
     useEffect(()=>{
        if(user) localStorage.setItem('user',JSON.stringify(user));
        else localStorage.removeItem('user');
     },[user]);
   
   
    return(
        <UserContext.Provider value={{user,setUser}}>
        {children}
        </UserContext.Provider>
    )
}
   