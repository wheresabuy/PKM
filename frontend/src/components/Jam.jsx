import { useEffect, useState } from "react";

export default function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formattedTime = time.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const pukul = {
    Jam: "Pukul",
  };

  return (
    <div className="text-sm text-white/80">
      {pukul.Jam} {formattedTime}
    </div>
  );
}
