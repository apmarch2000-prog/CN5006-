import { useState, useEffect } from "react";

// My Mood Weather Widget (Week 5 portfolio task)
// Shows a weather condition with a matching emoji and a click counter
// that tracks how many times the user clicks to express how the
// weather makes them feel.

const WEATHER = {
  Sunny: { emoji: "☀️", label: "Sunny", bg: "#ffe082" },
  Rainy: { emoji: "🌧️", label: "Rainy", bg: "#90caf9" },
  Cloudy: { emoji: "☁️", label: "Cloudy", bg: "#cfd8dc" },
};

function WeatherMoodWidget({ weather: selectedWeather }) {
  const [emoji, setEmoji] = useState(WEATHER.Sunny.emoji);
  const [bg, setBg] = useState(WEATHER.Sunny.bg);
  const [count, setCount] = useState(0);

  // useEffect runs whenever the weather prop changes and updates
  // the emoji and background colour to match the selected weather.
  useEffect(() => {
    const w = WEATHER[selectedWeather] || WEATHER.Sunny;
    setEmoji(w.emoji);
    setBg(w.bg);
  }, [selectedWeather]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div
      style={{
        background: bg,
        padding: "16px",
        margin: "10px",
        borderRadius: "12px",
        textAlign: "center",
        display: "inline-block",
        minWidth: "160px",
      }}
    >
      <h3>{selectedWeather}</h3>
      <div style={{ fontSize: "48px" }}>{emoji}</div>
      <p>This weather makes me feel:</p>
      <button type="button" onClick={handleClick}>
        {emoji} {count}
      </button>
    </div>
  );
}

export default WeatherMoodWidget;
