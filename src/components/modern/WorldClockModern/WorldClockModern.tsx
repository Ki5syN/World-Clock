import { type SubmitEvent } from "react";
import type { ModernClockItem } from "../../types";
import { MODERN_CITIES, STORAGE_KEYS } from "../../constants";
import WorldClockForm from "../../WorldClockForm/WorldClockForm";
import WorldClockList from "../../WorldClockList/WorldClockList";
import { useLocalStorage } from "../DigitalClock/useLocalStorage";
import "./WorldClockModern.css";

const WorldClockModern = () => {
  const [clocks, setClocks] = useLocalStorage<ModernClockItem[]>(
    STORAGE_KEYS.modern,
    [],
  );

  const handleAddModern = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const selectedZone = formData.get("timeZone") as string;

    const id = crypto?.randomUUID() ?? Date.now().toString();
    const foundCity = MODERN_CITIES.find(
      (city) => city.timeZone === selectedZone,
    );
    if (!foundCity) return;

    setClocks((prevClocks) => [
      ...prevClocks,
      {
        id,
        cityName: foundCity.name,
        timeZone: selectedZone,
      },
    ]);
    event.currentTarget.reset();
  };

  const onClose = (id: string) => {
    setClocks((prevClocks) => prevClocks.filter((clock) => clock.id !== id));
  };

  return (
    <div className="modern">
      <h2 className="modern__header">
        {" "}
        Modern React: Functional Components & Hooks{" "}
      </h2>
      <WorldClockForm mode="modern" handleAddModern={handleAddModern} />
      <WorldClockList mode="modern" clocks={clocks} onClose={onClose} />
    </div>
  );
};

export default WorldClockModern;
