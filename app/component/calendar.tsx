
import { readData } from "../action"
import { dataBlock } from "./displayblock"
import CalendarGrid from "./calendargrid";
import CalendarView from "./calendarview";
import { tagEntry,groupNames,exerciseProps,stringSplit,muscleGroup } from "@/lib/wordhandler";

const tagColors = [
    "bg-sky-200",
    "bg-green-200",
    "bg-orange-200",
    "bg-red-200",
    "bg-teal-200",
    "bg-purple-200",
]
export interface dateCell{
    id : number,
    x? : number,
    y? : number,
    displayDate : string,
    date? : Date,
    detials : Array<string>,
    dataList : Array<dataBlock>,
    target? : string,
    targetColor? : string,
    targetExercise? : Array<string>
}

function displayClick(){

}


export default async function Calendar(){
    const dateArray = new Array<dateCell>;
    const now = new Date();
    const nowMonth = now.getMonth();
    const nowYear = now.getFullYear();
    const firstDayOfMonth = new Date(nowYear, nowMonth, 1);
    const firstDay = firstDayOfMonth.getDay(); 
    const totalDays = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    let displayDate = now;
    let d=1;
    console.log(totalDays)
    let maxD = 35;
    if (firstDay+totalDays>35){maxD=42}
    for(let i=0;i<maxD;i++){
        let day = "";
        let nowdate = new Date();
        nowdate.setDate(d);
        nowdate.setMonth(nowMonth)
        nowdate.setFullYear(nowYear)
        if(i>=firstDay&&i<totalDays+firstDay){
            day=d.toString();
            d++
        }
        let cell : dateCell = {
            id : i, displayDate : day, detials : [], dataList : [],date:nowdate
        }
        dateArray.push(cell)
    }
    const data = await readData();
    //let [selected,setSelected] = useState(now.getDate()+firstDay-1)

    for(let i=0;i<data.length;i++){
        let d = new Date(data[i][0])
        if(d.getMonth()==nowMonth){
            let dayPos = d.getDate()+firstDay-1;
            let entry = stringSplit(data[i][1])
            if(entry.name!="TARGET"){
                let muscletag = tagEntry(entry.name)
                let block : dataBlock = {
                    id:data[i][0],
                    time:data[i][0],
                    data:data[i][1],
                    displayText:[],
                    tag:groupNames[muscletag],
                    tagColor:tagColors[muscletag]
                }
                dateArray[dayPos].dataList.push(block);
            }else{
                dateArray[dayPos].target = entry.tag;
                if(entry.tag){
                    dateArray[dayPos].targetColor = tagColors[groupNames.indexOf(entry.tag)];
                }
                if(entry.targetExercise){
                    dateArray[dayPos].targetExercise = entry.targetExercise;
                }
            }
        }
    }
    
    return (
        <div>
            <CalendarView dateArray={dateArray}/>
        </div>
    );
}