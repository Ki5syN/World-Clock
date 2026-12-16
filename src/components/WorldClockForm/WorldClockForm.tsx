import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { MODERN_CITIES } from "../constants";
import type { WorldClockFormProps } from "../types";
import "./WorldClockForm.css";

const WorldClockForm = (props: WorldClockFormProps) => {
  const { mode, handleAddVintage, handleAddModern } = props;

  const [errors, setErrors] = useState({
    cityName: "",
    dataUTC: "",
  });

  const onVintageSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const cityName = String(formData.get("cityName") ?? "").trim();
    const rawUTC = String(formData.get("dataUTC") ?? "").trim();
    const offset = Number(rawUTC);

    const newErrors = {
      cityName: cityName ? "" : "Введите название города",
      dataUTC:
        rawUTC !== "" && !Number.isNaN(offset) && offset >= -12 && offset <= 14
          ? ""
          : "Укажите число от -12 до 14",
    };

    setErrors(newErrors);

    if (newErrors.cityName || newErrors.dataUTC) {
      return;
    }

    handleAddVintage?.(event);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name } = event.currentTarget;

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  return mode === "vintage" ? (
    <form className={`${mode}-form`} onSubmit={onVintageSubmit}>
      <div className={`${mode}-form__field`}>
        <input
          className={`${mode}-form__name`}
          type="text"
          name="cityName"
          onChange={handleChange}
          placeholder="Введите город"
        />
        {errors.cityName && (
          <span className={`${mode}-form__error`}>{errors.cityName}</span>
        )}
      </div>
      <div className={`${mode}-form__field`}>
        <input
          className={`${mode}-form__utc`}
          type="text"
          name="dataUTC"
          onChange={handleChange}
          placeholder="Укажите UTC от-12 до 14"
        />
        {errors.dataUTC && (
          <span className={`${mode}-form__error`}>{errors.dataUTC}</span>
        )}
      </div>
      <button className={`${mode}-form__btn`}>Add</button>
    </form>
  ) : (
    <form className={`${mode}__form`} onSubmit={handleAddModern}>
      <select name="timeZone" className={`${mode}__select`}>
        {MODERN_CITIES.map((city) => (
          <option
            key={city.timeZone}
            value={city.timeZone}
            className={`${mode}__option`}
          >
            {`${city.name} (${city.offsetLabel})`}
          </option>
        ))}
      </select>
      <button className={`${mode}__btn`}>Add</button>
    </form>
  );
};

export default WorldClockForm;
