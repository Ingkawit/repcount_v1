import InputBlock from "./component/inputblock"
import DisplayBlock from "./component/displayblock"
import Calendar from "./component/calendar";

export default function Home() {
  return (
    <main>
      <div id="top" className="grid grid-cols-4 gap-3">
        <div className="col-span-full"><InputBlock /></div>
        
        <div className="col-span-full">
          <Calendar />
        </div>
      </div>
    </main>
  );
}
