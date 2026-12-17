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
        <div key={cell.id.toString()} className={`border-1 h-30 p-2 overflow-auto`} onClick={clicked}>
            <div className={`${cell.targetColor} overflow-x-auto flex rounded-sm shadow-sm`}>
                <p className="text-m font-mono font-semibold">{cell.displayDate}</p> {cell.targetExercise?.map(e=>(<div key={cell.id.toString()+e} className="text-xs m-1 dark:text-black">{e}</div>))}
            </div>
            {cell.dataList.map((block : dataBlock)=>{
                return (<div key={block.id} className={`${block.tagColor} m-1 overflow-x-auto text-sm p-1 rounded-sm dark:text-black`} >{block.data}</div>)
            })}
        </div>
    )
}