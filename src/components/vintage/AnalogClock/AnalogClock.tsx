import { Component } from "react";
import { type VintageClockItem } from "../../types";
import "./AnalogClock.css";

class AnalogClock extends Component<
  { clock: VintageClockItem; onClose: (id: string) => void },
  { hourDeg: number; minuteDeg: number }
> {
  timeoutId?: number;

  state = {
    hourDeg: 0,
    minuteDeg: 0,
  };

  componentDidMount() {
    this.updateTime();
    this.scheduleNextTick();
  }

  updateTime() {
    const { offset } = this.props.clock;
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const cityTime = new Date(utc + offset * 3600000);

    this.setState({
      hourDeg: (cityTime.getHours() % 12) * 30 + cityTime.getMinutes() * 0.5,
      minuteDeg: cityTime.getMinutes() * 6,
    });
  }

  scheduleNextTick() {
    const now = new Date();
    const msUntilNextMinute =
      (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    this.timeoutId = setTimeout(() => {
      this.updateTime();
      this.scheduleNextTick();
    }, msUntilNextMinute);
  }

  componentWillUnmount() {
    clearTimeout(this.timeoutId);
  }

  render() {
    const { cityName } = this.props.clock;
    const { id } = this.props.clock;
    const { onClose } = this.props;

    return (
      <div className="analog-clock">
        <h3 className="analog-clock__header">{cityName}</h3>
        <div className="analog-clock__face">
          <span className="analog-clock__dial" />
          <svg
            className="analog-clock__svg"
            viewBox="0 0 345 345"
            fill="none"
            xmlns="http://w3.org"
          >
            <g
              style={{
                transform: `rotate(${this.state.minuteDeg + 2.09}deg)`,
                transformOrigin: "172.5px 172.5px",
              }}
            >
              <g transform="translate(-6.5, -21.5)">
                <path
                  d="M178.661 201.735L172.898 24.8991L192.446 201.286L179.338 222.539L178.661 201.735Z"
                  fill="#4B3037"
                />
                <path
                  d="M178.661 201.735L172.898 24.8991L164.875 202.184L179.338 222.539L178.661 201.735Z"
                  fill="#828282"
                />
              </g>
            </g>

            <g
              style={{
                transform: `rotate(${this.state.hourDeg + 2.19}deg)`,
                transformOrigin: "172.5px 172.5px",
              }}
            >
              <g transform="translate(-6.5, -21.5)">
                <path
                  d="M180.488 201.28L175.044 88.8077L166.711 201.946L181.129 214.512L180.488 201.28Z"
                  fill="#4B3037"
                />
                <path
                  d="M180.488 201.28L175.044 88.8077L194.265 200.613L181.129 214.512L180.488 201.28Z"
                  fill="#828282"
                />
                <circle cx="179.083" cy="194.282" r="3.44828" fill="white" />
              </g>
            </g>
          </svg>
        </div>
        <button className="analog-clock__close" onClick={() => onClose(id)}>
          X
        </button>
      </div>
    );
  }
}

export default AnalogClock;
