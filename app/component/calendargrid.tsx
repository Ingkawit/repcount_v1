"use client"
import { dataBlock } from "./displayblock"
import { dateCell } from "./calendar"
import { groupNames } from "@/lib/wordhandler"

type CalendarGridProps = {
    cell: dateCell
    clicked?: () => void
}

export default function CalendarGrid({cell,clicked} : CalendarGridProps){
    return (
        <div key={cell.id.toString()} className="border-1 bg-gray h-30 p-2 overflow-auto" onClick={clicked}>
            {cell.displayDate}
            {cell.dataList.map((block : dataBlock)=>{
                return (<div key={block.id} className={`${block.tagColor} m-1 overflow-x-auto text-sm p-1 rounded-sm dark:text-black`} >{block.data}</div>)
            })}
        </div>
    )
}