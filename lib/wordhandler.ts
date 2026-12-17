import exercises from "@/lib/exercises.json"
export interface Entry{
    name : string;
    props : Array<number>;
    tag? : string;
    targetExercise? : Array<string>;
}
export const exerciseKey = Object.keys(exercises);
const key = [
    "rep","set","kg","min","speed","size"
]
export const muscleList = ["lats","upperBack","lowerBack","traps","upperChest","midChest","lowerChest","frontDelt","sideDelt","rearDelt","biceps","triceps","forearms","quads","hamstrings","glutes","calves","adductors","abductors","hipFlexors","abs","obliques"]
export const muscleGroup = ["BACK","BACK","BACK","BACK","CHEST","CHEST","CHEST","SHOULDER","SHOULDER","SHOULDER","ARM","ARM","ARM","LEG","LEG","LEG","LEG","LEG","LEG","LEG","ABS","ABS"]
const groups = [["lats","upperBack","lowerBack","traps"],["upperChest","midChest","lowerChest"],["frontDelt","sideDelt","rearDelt"],["biceps","triceps","forearms"],["quads","hamstrings","glutes","calves","adductors","abductors","hipFlexors"],["abs","obliques"]]
export const groupNames = ["BACK","CHEST","SHOULDER","ARM","LEG","ABS"]
export function stringSplit(str:string,){
    let props = new Array(key.length).fill(0);
    let arr = str.split(" ");
    let entry : Entry = {name:"",props:[]};
    let main = arr[0];
    entry.name = main;
    if(main=="TARGET"){
        entry.props = [];
        entry.tag = arr[1];
        if(arr[2]) entry.targetExercise = arr[2].replace(/^\(|\)$/g, "").split(/\s*,\s*/);
        return entry;
    }
    for(let i=1;i<arr.length;i++){
        if(/[a-z]/i.test(arr[i])){
            let p = arr[i].split("-")
            let k = key.findIndex(x => x==p[0])
            if(k>=0){
                props[k]=Number(p[1])
            }
        }
    }
    entry.props = props
    return entry;
}
interface x{
    text:string;
    value:number;
}
export function suggestKey(str:string,entered:number){
    if(entered==1){return []}
    let suggestion : Array<x> = [];
    let loweredInput = str.trim().toLowerCase();
    if(!loweredInput) return [];
    let limit = 8;
    for(let i=0;i<exerciseKey.length;i++){
        let loweredKey = exerciseKey[i].toLowerCase();
        let index = loweredKey.indexOf(loweredInput);
        if(index>=0){
            if(suggestion.length==0){
                suggestion.push({text:exerciseKey[i],value:index})
            }else{
                let l = suggestion.length
                for(let j=0;j<l;j++){
                    if(j==l-1){suggestion.push({text:exerciseKey[i],value:index}); break;}
                    if(index<suggestion[j].value){
                        suggestion.splice(j,0,{text:exerciseKey[i],value:index})
                        break;
                    }
                }
            }
        }
        if(suggestion.length>limit){suggestion.pop();}
    }
    return suggestion;
}

export function exerciseProps(exerciseName:string){
    let muscles = []
    let target = (exercises as Record<string,string[]>)[exerciseName]
    return muscleList.map(muscle=>{
        let x = target.indexOf(muscle)
        if(x>=0){
            return target.length-x;
        }else{
            return 0;
        }
    })
}

export function tagEntry(exerciseName:string){
    let target = (exercises as Record<string,string[]>)[exerciseName]
    if(!target)return 0;
    let mainMuscle = target[0]
    for(let i=0;i<groups.length;i++){
        if(groups[i].includes(mainMuscle)){
            return i;
        }
    }
    return 0;
}