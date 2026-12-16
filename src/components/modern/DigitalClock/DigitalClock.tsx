import type { ModernClockItem } from "../../types";
import ClockDial from "./ClockDial";
import Colon from "./Colon";
import Digit from "./Digit";
import { useTimezoneClock } from "./useTimezoneClock";
import "./DigitalClock.css";

const DigitalClock = ({
  clock,
  onClose,
}: {
  clock: ModernClockItem;
  onClose: (id: string) => void;
}) => {
  const time = useTimezoneClock(clock.timeZone);

  const [hours = "00", minutes = "00", seconds = "00"] = time.split(":");

  return (
    <div className="digital-clock">
      <div className="digital-clock__face">
        <ClockDial seconds={Number(seconds)} />
        <div className="digital-clock__subdial">
          <Digit value={hours[0]} />
          <Digit value={hours[1]} />
          <Colon />
          <Digit value={minutes[0]} />
          <Digit value={minutes[1]} />
        </div>
      </div>
      <h3 className="digital-clock__header">{clock.cityName}</h3>
      <button
        className="digital-clock__close"
        onClick={() => onClose(clock.id)}
      >
        X
      </button>
    </div>
  );
};

export default DigitalClock;
