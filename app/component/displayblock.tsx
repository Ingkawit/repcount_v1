import {readData} from "@/app/action"

export interface dataBlock{
    id: string;
    time : string;
    data : string;
    displayText : Array<string>;
    tag: string;
    tagColor?: string;
}
export default async function DisplayBlock(){
    const data = await readData();
    let blockArray = [];
    for(let i=0;i<data.length;i++){
        let block : dataBlock = {
            id: i.toString(),
            time: data[i][0],
            data: data[i][1],
            tag : "-",
            displayText : ["-"]}
        blockArray.push(block)
    }
    console.log(blockArray)
    return (
        <div className="col-span-full row-span-2 bg-black h-full text-white text-center">
            {blockArray.map((block:dataBlock)=>(
                <div key={block.id} className="flex bg-green m-2">
                    <div>{block.time}</div>
                    <div>{block.data}</div>
                </div>
            ))}
        </div>
    );
}