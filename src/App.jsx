import { format } from "date-fns";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock_container">
      <div className="clock_card">
        <span className="label">CURRENT DATE & TIME</span>

        <h1>{format(currentTime, "h:mm:ss a")}</h1>

        <p>{format(currentTime, "EEEE, MMMM d, yyyy")}</p>
      </div>
    </div>
  );
}

export default App;