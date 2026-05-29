import { useEffect, useState } from "react";

const Stopwatch = () => {
  const [startclock, setStartclock] = useState(false);
  const [startTime, setStartTime] = useState(0);
  const [time, setTime] = useState(0);

  // Animation Frame Loop
  useEffect(() => {
    if (!startclock) return;

    let frameId:any;

    const update = () => {
      setTime(performance.now() - startTime);
      frameId = requestAnimationFrame(update);
    };

    frameId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [startclock, startTime]);

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e:any) => {

      if (e.code === "Space") {
        e.preventDefault();

        if (!startclock) {
          setStartTime(performance.now() - time);
        }

        setStartclock((prev) => !prev);
      }

      if (e.code === "KeyR") {
        setStartclock(false);
        setTime(0);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [startclock, time]);

  // Time Formatting
  const hours = Math.floor(time / 3600000)
    .toString()
    .padStart(2, "0");

  const minutes = Math.floor((time % 3600000) / 60000)
    .toString()
    .padStart(2, "0");

  const seconds = Math.floor((time % 60000) / 1000)
    .toString()
    .padStart(2, "0");

  const centiseconds = Math.floor((time % 1000) / 10)
    .toString()
    .padStart(2, "0");

  const timeBlocks = [
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
    { label: "Centiseconds", value: centiseconds },
  ];

  // Controls
  const toggleStopwatch = () => {
    if (!startclock) {
      setStartTime(performance.now() - time);
    }

    setStartclock((prev) => !prev);
  };

  const resetStopwatch = () => {
    setStartclock(false);
    setTime(0);
  };

  return (
    <div className="flex flex-col gap-10">

      {/* Header */}
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          Stopwatch
        </h2>

        <p className="text-zinc-400 mt-3 text-base md:text-lg">
          Press{" "}
          <span className="text-white font-semibold">Space</span>
          {" "}to Start / Stop
          {" "}•{" "}
          <span className="text-white font-semibold">R</span>
          {" "}to Reset
        </p>
      </div>

      {/* Time Display */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

        {timeBlocks.map((block) => (
          <div
            key={block.label}
            className="bg-[#232329] border border-zinc-700 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col items-center justify-center"
          >
            <div className="text-5xl md:text-6xl font-bold tracking-widest">
              {block.value}
            </div>

            <div className="mt-4 text-xs md:text-sm uppercase tracking-[0.25em] text-zinc-400 text-center">
              {block.label}
            </div>
          </div>
        ))}

      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4 flex-wrap">

        <button
          onClick={toggleStopwatch}
          className={`px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-200 active:scale-95 ${
            startclock
              ? "bg-red-500 hover:bg-red-400"
              : "bg-emerald-500 hover:bg-emerald-400"
          }`}
        >
          {startclock ? "Stop" : "Start"}
        </button>

        <button
          onClick={resetStopwatch}
          className="px-8 py-4 rounded-2xl bg-zinc-700 hover:bg-zinc-600 font-semibold text-lg transition-all duration-200 active:scale-95"
        >
          Reset
        </button>

      </div>
    </div>
  );
};

export default Stopwatch;