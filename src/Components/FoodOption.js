import {gridElements} from "../Utils/FoodData"
import FoodCard from "./FoodCard"
export default function FoodOption(){
    return(
        <>
            <h1 className="text-2xl font-bold container mx-auto mt-10">Order our best food options</h1>
            <div className="w-[80%] container mx-auto flex flex-wrap mt-10 gap-5">
                {
                    gridElements.map((FoodData)=><FoodCard key={FoodData.id} FoodData={FoodData}></FoodCard>)
                }
            </div>
        </>
    )
}