import { useState } from "react";
import Stopwatch from "./components/Stopwatch";
import Timer from "./components/Timer";

function App() {
  const [activeTool, setActiveTool] = useState("stopwatch");

  return (
    <main className="min-h-screen bg-[#0f0f12] text-white flex items-center justify-center px-4 py-10">
      
      <section className="w-full max-w-6xl flex flex-col gap-8">

        {/* Header */}
        <header className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Time Studio
          </h1>

          <p className="text-zinc-400 mt-4 text-lg">
            Precision timing tools built with React
          </p>
        </header>

        {/* Navigation */}
        <div className="flex justify-center gap-4 flex-wrap">

          <button
            onClick={() => setActiveTool("stopwatch")}
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-200 ${
              activeTool === "stopwatch"
                ? "bg-white text-black"
                : "bg-[#1c1c22] hover:bg-[#27272f]"
            }`}
          >
            Stopwatch
          </button>

          <button
            onClick={() => setActiveTool("timer")}
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-200 ${
              activeTool === "timer"
                ? "bg-white text-black"
                : "bg-[#1c1c22] hover:bg-[#27272f]"
            }`}
          >
            Timer
          </button>

        </div>

        {/* Main Tool Container */}
        <div className="w-full bg-[#18181c] border border-zinc-800 rounded-[2rem] p-6 md:p-10 shadow-2xl">

          {activeTool === "stopwatch" && <Stopwatch />}

          {activeTool === "timer" && (
            <div className="min-h-[400px] flex items-center justify-center text-zinc-500 text-2xl font-medium">
              <Timer/>
            </div>
          )}

        </div>

      </section>
    </main>
  );
}

export default App;