import { Component, type SubmitEvent } from "react";
import { type VintageClockItem } from "../../types";
import WorldClockForm from "../../WorldClockForm/WorldClockForm";
import WorldClockList from "../../WorldClockList/WorldClockList";
import { STORAGE_KEYS } from "../../constants";
import "./WorldClockVintage.css";

class WorldClockVintage extends Component<
  Record<string, never>,
  { clocks: VintageClockItem[] }
> {
  state = {
    clocks: (() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEYS.vintage);
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    })(),
  };

  componentDidUpdate(
    _prevProps: Record<string, never>,
    prevState: { clocks: VintageClockItem[] },
  ) {
    if (prevState.clocks !== this.state.clocks) {
      localStorage.setItem(
        STORAGE_KEYS.vintage,
        JSON.stringify(this.state.clocks),
      );
    }
  }

  handleAddVintage = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const cityName = String(formData.get("cityName") ?? "");
    const offset = Number(formData.get("dataUTC"));
    const id = crypto?.randomUUID() ?? Date.now().toString();

    this.setState((prevState) => ({
      clocks: [...prevState.clocks, { id, cityName, offset }],
    }));
    event.currentTarget.reset();
  };

  onClose = (id: string) => {
    this.setState((prevState) => ({
      clocks: prevState.clocks.filter((clock) => clock.id !== id),
    }));
  };

  render() {
    return (
      <div className="vintage">
        <h2 className="vintage__header">
          Old School: Class Components & Lifecycle
        </h2>
        <WorldClockForm
          mode="vintage"
          handleAddVintage={this.handleAddVintage}
        />
        <WorldClockList
          mode="vintage"
          clocks={this.state.clocks}
          onClose={this.onClose}
        />
      </div>
    );
  }
}

export default WorldClockVintage;
