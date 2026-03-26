

function DrinkList({ drinks, removeDrink, editDrink }) {
  if (!drinks || drinks.length === 0) return null;
  return (
    <ul style={{listStyle:"none",padding:0}}>
      {drinks.map((d, i) => (
        <li key={i} style={{display:"flex",alignItems:"center",gap:12,marginBottom:8}}>
          {d.image && (
            <img src={"/src/obrazky/"+d.image} alt={d.name} style={{width:36,height:36,objectFit:"contain",borderRadius:6}} />
          )}
          <span style={{minWidth:90}}>{d.name || "Vlastní drink"}</span>
          <input
            type="number"
            value={d.volume}
            min={10}
            style={{width:60}}
            onChange={e => editDrink && editDrink(i, { ...d, volume: Number(e.target.value) })}
          />
          <span>ml, {d.alcohol}%</span>
          <button onClick={() => removeDrink(i)} style={{marginLeft:8}}>Smazat</button>
        </li>
      ))}
    </ul>
  );
}

export default DrinkList;