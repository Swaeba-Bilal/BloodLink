import { useEffect, useState } from "react";
import { BLOOD_TYPES, CITIES } from "../constants.js";

// The rounded search bar under the hero.
// "value" is the search that is currently applied, "onSearch" is called when Search is pressed.
export default function SearchStrip({ value, onSearch }) {
  const [bloodType, setBloodType] = useState(value.bloodType);
  const [city, setCity] = useState(value.city);

  // Keep the bar in sync when the blood type chips below are used
  useEffect(() => {
    setBloodType(value.bloodType);
    setCity(value.city);
  }, [value]);

  return (
    <div className="w strip-wrap">
      <div className="strip">
        <div className="f">
          <label htmlFor="bt">Blood type</label>
          <select id="bt" value={bloodType} onChange={(e) => setBloodType(e.target.value)}>
            <option value="">Any type</option>
            {BLOOD_TYPES.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className="f">
          <label htmlFor="city">City</label>
          <select id="city" value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">All three cities</option>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <button className="btn" onClick={() => onSearch({ bloodType, city })}>Search</button>
      </div>
    </div>
  );
}
