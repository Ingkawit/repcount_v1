"use client"
import { dateCell } from "./calendar";
import { dataBlock } from "./displayblock";
import { useState } from "react";
import CalendarGrid from "./calendargrid";

export default function CalendarView({dateArray}:{dateArray:Array<dateCell>}){
    const now = new Date();
    const nowMonth = now.getMonth();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const firstDay = firstDayOfMonth.getDay(); 
    const totalDays = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    let [selected,setSelected] = useState(now.getDate()+firstDay-1)
    return (
        <div>
            <div className="grid grid-cols-2">
                <div className="grid grid-cols-7 col-span-2">
                    {dateArray.map((cell)=>(
                        <CalendarGrid key={cell.id.toString()} cell={cell} clicked={()=>{
                            setSelected(cell.id)
                            console.log(cell.id)
                        }} />
                    ))}
                </div>
                
            </div>
            <div className="bg-black-50 p-2 m-2">
                <p className="font-bold font-serif">{new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
}).format(dateArray[selected].date).replace(",", "")}</p>
                {dateArray[selected].dataList.map((block : dataBlock)=>(
                    <div key={block.id} className={`${block.tagColor} m-1 overflow-x-auto text-sm p-1 rounded-sm dark:text-black`} >{block.data} {block.tag}</div>
                ))}
            </div>
        </div>
    )
}