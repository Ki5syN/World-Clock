import { ALL_SEGMENTS, DIGIT_MAP, SEGMENT_PATHS } from "../../constants";
import "./Digit.css";

const Digit = ({ value }: { value: string }) => {
  const activeSegments = DIGIT_MAP[value] ?? [];

  return (
    <svg
      viewBox="0 0 76 129"
      fill="none"
      className="digital-clock__digit"
      aria-label={value}
    >
      {ALL_SEGMENTS.map((segment) => {
        const isActive = activeSegments.includes(segment);
        return (
          <path
            key={segment}
            d={SEGMENT_PATHS[segment]}
            className={`digit__segment ${isActive ? "digit__segment--active" : ""}`}
          />
        );
      })}
    </svg>
  );
};

export default Digit;
