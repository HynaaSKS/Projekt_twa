

import { useRef } from "react";

function DrinkForm({ addDrink }) {
  const volumeRef = useRef();
  const alcoholRef = useRef();
  return (
    <div>
      <input placeholder="Objem (ml)" type="number" ref={volumeRef} />
      <input placeholder="Alkohol (%)" type="number" ref={alcoholRef} />
      <button onClick={() => {
        if (!volumeRef.current.value || !alcoholRef.current.value) return;
        addDrink({ volume: Number(volumeRef.current.value), alcohol: Number(alcoholRef.current.value) });
        volumeRef.current.value = "";
        alcoholRef.current.value = "";
      }}>Přidat</button>
    </div>
  );
}

export default DrinkForm;