import DigitalClock from "../modern/DigitalClock/DigitalClock";
import AnalogClock from "../vintage/AnalogClock/AnalogClock";
import type {
  ModernClockItem,
  VintageClockItem,
  WorldClockListProps,
} from "../types";
import "./WorldClockList.css";

const WorldClockList = (props: WorldClockListProps) => {
  const { mode, clocks, onClose } = props;

  return (
    <ul className="world-clock__list">
      {clocks.map((clock) => (
        <li key={clock.id} className={`${mode}__item`}>
          {mode === "vintage" ? (
            <AnalogClock clock={clock as VintageClockItem} onClose={onClose} />
          ) : (
            <DigitalClock clock={clock as ModernClockItem} onClose={onClose} />
          )}
        </li>
      ))}
    </ul>
  );
};

export default WorldClockList;
