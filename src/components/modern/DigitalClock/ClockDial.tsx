import { TICKS } from "../../constants";
import "./ClockDial.css";

const ClockDial = ({ seconds }: { seconds: number }) => {
  return (
    <svg
      viewBox="0 0 550 550"
      fill="none"
      className="digital-clock__clock-dial"
      aria-hidden="true"
    >
      <g className="clock-dial__rings">
        <path d="M525.027 274.655C525.027 412.93 412.93 525.027 274.654 525.027C136.379 525.027 24.2817 412.93 24.2817 274.655C24.2817 136.379 136.379 24.2819 274.654 24.2819C412.93 24.2912 525.027 136.379 525.027 274.655ZM274.654 26.8688C137.808 26.8688 26.8687 137.808 26.8687 274.655C26.8687 411.501 137.808 522.44 274.654 522.44C411.501 522.44 522.44 411.501 522.44 274.655C522.44 137.808 411.501 26.8688 274.654 26.8688Z" />
        <path d="M550 275C550 426.882 426.882 550 275 550C123.118 550 0 426.882 0 275C0 123.118 123.127 0 275 0C426.873 0 550 123.118 550 275ZM275 2.65231C124.593 2.65231 2.65231 124.584 2.65231 275C2.65231 425.407 124.584 547.348 275 547.348C425.416 547.348 547.348 425.416 547.348 275C547.348 124.584 425.416 2.65231 275 2.65231Z" />
      </g>

      {TICKS.map((tick) => {
        const isPassed = tick <= seconds;
        const isCurrent = tick === seconds;

        return (
          <rect
            key={tick}
            x="266"
            y="8.5"
            width="18"
            height="8.6"
            transform={`rotate(${tick * 6} 275 275)`}
            className={`clock-dial__tick ${
              isPassed ? "clock-dial__tick--passed" : ""
            } ${isCurrent ? "clock-dial__tick--current" : ""}`}
          />
        );
      })}
    </svg>
  );
};

export default ClockDial;
