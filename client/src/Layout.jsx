import Header from "./Header"
import {Outlet} from "react-router-dom"


export default function Layout(){
    return (
        <div className="py-4 px-4 md:px-8 flex flex-col min-h-screen bg-gray-900">
            <Header />
            <main className="flex-grow">
                <Outlet />
            </main>
        </div>
    )
}