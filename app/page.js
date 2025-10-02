
import ItemScore from "./components/ItemScore";
import data from "@/app/data.json";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen font-hankengrotesk">
       <section className="flex flex-col lg:flex-row w-full lg:max-w-2xl min-h-90 bg-white rounded-4xl shadow-lg">

          <div className="py-12 lg:w-1/2 min-h-90 bg-gradient-to-b from-bgbutton to-bgblock rounded-4xl overflow-hidden">
            <div className="flex flex-col items-center justify-between text-center text-white min-h-90">
              <h1 className="text-xl"> Your Result </h1>
              <div className="rounded-full bg-bgblock h-45 w-45 flex flex-col items-center justify-center">
                <span className="text-6xl">76</span>
                <p> of 100</p>
              </div>
              <p className="text-2xl font-bold"> Great </p>
              <p className="w-3/5"> You scored higher than 65% of the people who have taken these tests.</p>
            </div>
          </div>

          <div className="lg:w-1/2 p-10">
            <h2 className="text-xl text-black font-semibold mb-8"> Summary</h2>
            {data.map((item, id)=>
            (<ItemScore key={id} category={item.category} image={item.icon} score={item.score} color={item.color}/>)
            )}

            <button className="px-4 py-3 my-12 bg-gray-800 text-white w-full rounded-xl 
                              cursor-pointer hover:bg-gradient-to-b hover:from-bgbutton hover:to-bgblock"> Continue </button>

          </div>        
       </section>
    </main>
  );
}
