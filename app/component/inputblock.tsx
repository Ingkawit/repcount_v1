"use client"
import {appendData, readData,writeData} from "@/app/action"
import { useState,useRef } from 'react';
import { stringSplit,Entry,exerciseKey,suggestKey,exerciseProps} from "@/lib/wordhandler";


export default function InputBlock(){
    const [inputText,setInputText] = useState("")
    const [entered,setEntered] = useState(0)
    const inputRef = useRef<HTMLInputElement>(null)
    async function showData(){
        const data = await readData()
        console.log(data)
    }
    return (
        <div className="grid grid-cols-4">
            <input id="inp1" type="text" className="border-2 border-black col-span-3" ref={inputRef} value={inputText} onChange={(e)=>{
                setInputText(e.target.value);
                if(e.target.value==""){setEntered(0);}
            }}></input>
            <button id="enter" className="bg-black text-white" onClick={()=>{
                const date = new Date();
                let entry = stringSplit(inputText);
                let muscles = exerciseProps(entry.name).map(m=>m.toString())
                appendData([date.toISOString(),inputText].concat(muscles))
                console.log(entry.props)
                setInputText("")
            }}>enter</button>
            <div className="flex col-span-full overflow-x-auto">
                {suggestKey(inputText,entered).map((s)=>(
                    <div key={s.text} className="bg-red-50 mx-2 p-2 rounded-xl text-xs dark:text-black" onClick={()=>{
                        setInputText(s.text)
                        setEntered(1)
                        inputRef.current?.focus();
                    }}>{s.text}</div>
                ))}
            </div>
        </div>
    );
}