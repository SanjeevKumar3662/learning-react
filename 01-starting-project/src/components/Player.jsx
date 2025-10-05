import { useState } from "react";

export default function Player() {
  const [name, setName] = useState("");
  const [entityName, setEntityName] = useState("Unknown");

  function handleChange(e) {
    setName(e.target.value);
  }

  function handleClick() {
    setEntityName(name);
  }

  return (
    <section id="player">
      <h2>Welcome {entityName} entity</h2>
      <p>
        <input type="text" onChange={handleChange} value={name.toUpperCase()} />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
