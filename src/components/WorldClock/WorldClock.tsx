import WorldClockModern from "../modern/WorldClockModern/WorldClockModern";
import WorldClockVintage from "../vintage/WorldClockVintage/WorldClockVintage";
import "./WorldClock.css";

const WorldClock = () => {
  return (
    <div className="world-clock">
      <WorldClockVintage />
      <WorldClockModern />
    </div>
  );
};

export default WorldClock;
