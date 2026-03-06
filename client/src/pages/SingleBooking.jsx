import { useParams } from "react-router-dom";

export function SingleBooking(){
    const {id} = useParams();

    

    return(
        <div className="bg-gray-200  mt-6">
        {alert ("Your single booking done")}
        </div>
    )
}