import { useParams } from "react-router"
import { useEffect, useState } from "react";

export default function SearchFood() {
    const { id } = useParams();
    const [food, setFood] = useState("")
    const [RestData, setRestData] = useState([]);
    useEffect(() => {
        async function fetchData() {
            try {
                const proxyServer = "https://corsproxy.io/?";
                const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.9879847&lng=77.6648967&is-seo-homepage-enabled=true";

                const response = await fetch(proxyServer + swiggyAPI);
                const data = await response.json();
                setRestData(
                    data?.data?.cards?.find(
                        card => card?.card?.card?.gridElements?.infoWithStyle?.restaurants
                    )?.card?.card?.gridElements?.infoWithStyle?.restaurants || []
                );


            } catch (error) {
                console.error("Fetch Error:", error);
            }
        }
        fetchData();
    }, [])
    return (
        <div className="w-[80%] mx-auto mt-20">
            <input className="w-full pl-10 py-4 text-2xl bg-gray-200 rounded-2xl border" placeholder="Search here" onChange={(e) => setFood(e.target.value)}></input>
        </div>
    )
}


