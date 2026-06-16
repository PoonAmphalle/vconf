import React, { useState, useEffect } from "react";

function Welcome() {
 
  

  const [segment, setSegment] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [model, setModel] = useState("");
  const [quantity, setQuantity] = useState("");

   const [segments, setSegments] = useState([]);
const [manufacturers, setManufacturers] = useState([]);
const [models, setModels] = useState([]);

useEffect(() => {
  fetch("http://localhost:8080/vehicle/segments")
    .then((res) => res.json())
    .then((data) => setSegments(data))
    .catch((err) => console.error(err));
}, []);

  const handleSegmentChange = (e) => {
    const selectedSegment = e.target.value;

  setSegment(selectedSegment);
  setManufacturer("");
  setModel("");

  fetch(
    `http://localhost:8080/vehicle/manufacturers/${selectedSegment}`
  )
    .then((res) => res.json())
    .then((data) => setManufacturers(data))
    .catch((err) => console.error(err));

  // Keep min quantity logic for now
  const minQtyMap = {
    "Small Car": 8,
    "Compact Car": 6,
    Sedan: 5,
    SUV: 3,
    "Luxury Car": 2,
  };

  setQuantity(minQtyMap[selectedSegment] || "");
  };

  const handleManufacturerChange = (e) => {
  const selectedManufacturer = e.target.value;

  setManufacturer(selectedManufacturer);
  setModel("");

  fetch(
    `http://localhost:8080/vehicle/models/${selectedManufacturer}`
  )
    .then((res) => res.json())
    .then((data) => setModels(data))
    .catch((err) => console.error(err));
};
  
  

  const handleGo = () => {
    if (!segment || !manufacturer || !model) {
      alert("Please select all fields");
      return;
    }

    const minQtyMap = {
  "Small Car": 8,
  "Compact Car": 6,
  Sedan: 5,
  SUV: 3,
  "Luxury Car": 2,
};

const minQty = minQtyMap[segment];

    if (quantity < minQty) {
      alert(`Minimum quantity for ${segment} is ${minQty}`);
      return;
    }

    alert("Proceeding to Default Configuration Page");
  };

  return (
    <div>
      <h2>Welcome Page</h2>

      <div>
        <label>Vehicle Segment: </label>
        <select value={segment} onChange={handleSegmentChange}>
          <option value="">Select Segment</option>

          {segments.map((seg) => (
  <option key={seg} value={seg}>
    {seg}
  </option>
))}
        </select>
      </div>

      <br />

      <div>
        <label>Manufacturer: </label>
        <select
          value={manufacturer}
         onChange={handleManufacturerChange}
          disabled={!segment}
        >
          <option value="">Select Manufacturer</option>

          {manufacturers.map((mfg) => (
            <option key={mfg} value={mfg}>
              {mfg}
            </option>
          ))}
        </select>
      </div>

      <br />

      <div>
        <label>Model: </label>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          disabled={!manufacturer}
        >
          <option value="">Select Model</option>

          {models.map((mdl) => (
            <option key={mdl} value={mdl}>
              {mdl}
            </option>
          ))}
        </select>
      </div>

      <br />

      <div>
        <label>Quantity: </label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
      </div>

      <br />

      <button onClick={handleGo}>Go</button>
    </div>
  );
}

export default Welcome;