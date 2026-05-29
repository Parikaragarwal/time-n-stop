import { useEffect, useState } from "react";

const formatTime = (ms:number) => {
  const total = Math.max(ms, 0);

  const hours = Math.floor(total / 3600000)
    .toString()
    .padStart(2, "0");

  const minutes = Math.floor((total % 3600000) / 60000)
    .toString()
    .padStart(2, "0");

  const seconds = Math.floor((total % 60000) / 1000)
    .toString()
    .padStart(2, "0");

  const centiseconds = Math.floor((total % 1000) / 10)
    .toString()
    .padStart(2, "0");

  return {
    hours,
    minutes,
    seconds,
    centiseconds,
  };
};

const Timer = () => {
  // Timer state
  const [startTimer, setStartTimer] = useState(false);
  const [startTime, setStartTime] = useState(0);
  const [givenTime, setGivenTime] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Form state
  const [formData, setFormData] = useState({
    hours: "",
    minutes: "",
    seconds: "",
  });

  const [error, setError] = useState("");

  // Derived state
  const remainingTime = Math.max(
    givenTime - elapsedTime,
    0
  );

  const formattedTime = formatTime(remainingTime);

  // Animation Loop
  useEffect(() => {
    if (!startTimer) return;

    let frameId:number;

    const update = () => {
      const elapsed = performance.now() - startTime;

      // Timer completed
      if (elapsed >= givenTime) {
        setElapsedTime(givenTime);
        setStartTimer(false);
        return;
      }

      setElapsedTime(elapsed);

      frameId = requestAnimationFrame(update);
    };

    frameId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [startTimer, startTime, givenTime]);

  // Generic Input Handler
  const handleChange = (e:any) => {
    const { name, value } = e.target;

    // Only allow positive integers
    if (!/^\d*$/.test(value)) return;

    // Restrict minutes/seconds to 59
    if (
      (name === "minutes" ||
        name === "seconds") &&
      Number(value) > 59
    ) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Submit Form
  const handleSubmit = (e:any) => {
    e.preventDefault();

    const hours =
      Number(formData.hours) || 0;

    const minutes =
      Number(formData.minutes) || 0;

    const seconds =
      Number(formData.seconds) || 0;

    const totalMs =
      hours * 3600000 +
      minutes * 60000 +
      seconds * 1000;

    if (totalMs <= 0) {
      setError(
        "Please enter a valid duration."
      );
      return;
    }

    setGivenTime(totalMs);

    setElapsedTime(0);

    setError("");
  };

  // Start / Pause
  const toggleTimer = () => {
    if (givenTime <= 0) {
      setError(
        "Please set a timer first."
      );

      return;
    }

    if (!startTimer) {
      setStartTime(
        performance.now() - elapsedTime
      );
    }

    setStartTimer((prev) => !prev);
  };

  // Reset
  const resetTimer = () => {
    setStartTimer(false);
    setStartTime(0);
    setGivenTime(0);
    setElapsedTime(0);
    setFormData({
      hours: "",
      minutes: "",
      seconds: "",
    });

    setError("");
  };

  const timeBlocks = [
    {
      label: "Hours",
      value: formattedTime.hours,
    },
    {
      label: "Minutes",
      value: formattedTime.minutes,
    },
    {
      label: "Seconds",
      value: formattedTime.seconds,
    },
    {
      label: "Centiseconds",
      value: formattedTime.centiseconds,
    },
  ];

  return (
    <div className="flex flex-col gap-10">

      {/* Header */}
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          Timer
        </h2>

        <p className="text-zinc-400 mt-3">
          High precision countdown timer
        </p>
      </div>

      {/* Setup Form */}
      {!givenTime && (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-8"
        >

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {[
              {
                label: "Hours",
                name: "hours",
                placeholder: "00",
              },
              {
                label: "Minutes",
                name: "minutes",
                placeholder: "00",
              },
              {
                label: "Seconds",
                name: "seconds",
                placeholder: "00",
              },
            ].map((field) => (
              <div
                key={field.name}
                className="flex flex-col gap-3"
              >

                <label className="text-sm uppercase tracking-[0.2em] text-zinc-400">
                  {field.label}
                </label>

                <input
                  type="text"
                  name={field.name}
                  value={
                    formData[field.name as keyof typeof formData]
                  }
                  placeholder={
                    field.placeholder
                  }
                  onChange={handleChange}
                  className="bg-[#232329] border border-zinc-700 rounded-3xl px-5 py-5 text-4xl font-bold outline-none focus:border-white transition-all placeholder:text-zinc-600"
                />
              </div>
            ))}

          </div>

          {error && (
            <div className="text-red-400 text-center text-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="bg-white text-black rounded-3xl py-5 text-lg font-semibold hover:opacity-90 transition-all active:scale-[0.98]"
          >
            Set Timer
          </button>

        </form>
      )}

      {/* Timer Display */}
      {givenTime > 0 && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

            {timeBlocks.map((block) => (
              <div
                key={block.label}
                className="bg-[#232329] border border-zinc-700 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col items-center justify-center"
              >

                <div className="text-5xl md:text-6xl font-bold tracking-widest">
                  {block.value}
                </div>

                <div className="mt-4 text-xs md:text-sm uppercase tracking-[0.25em] text-zinc-400">
                  {block.label}
                </div>

              </div>
            ))}

          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 flex-wrap">

            <button
              onClick={toggleTimer}
              className={`px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-200 active:scale-95 ${
                startTimer
                  ? "bg-red-500 hover:bg-red-400"
                  : "bg-emerald-500 hover:bg-emerald-400"
              }`}
            >
              {startTimer
                ? "Pause"
                : "Start"}
            </button>

            <button
              onClick={resetTimer}
              className="px-8 py-4 rounded-2xl bg-zinc-700 hover:bg-zinc-600 font-semibold text-lg transition-all duration-200 active:scale-95"
            >
              Reset
            </button>

          </div>
        </>
      )}
    </div>
  );
};

export default Timer;