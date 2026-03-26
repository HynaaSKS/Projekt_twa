
import { useState } from "react";
import { predefinedDrinks } from "../../data";
import DrinkForm from "./DrinkForm";
import DrinkList from "./drinklist";

function Calculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [gender, setGender] = useState("male");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [drinks, setDrinks] = useState([]);
  const [bac, setBac] = useState(null);
  const [soberTime, setSoberTime] = useState("");
  const [showOffer, setShowOffer] = useState(false);

  const addDrink = (drink) => setDrinks([...drinks, drink]);
  const removeDrink = (i) => setDrinks(drinks.filter((_, idx) => idx !== i));
  const editDrink = (i, drink) => setDrinks(drinks.map((d, idx) => idx === i ? drink : d));

  const calculate = () => {
    if (!weight || !height || drinks.length === 0) return;
    const r = gender === "male" ? 0.7 : 0.6;
    const eliminationRate = gender === "male" ? 0.15 : 0.13;
    const total = drinks.reduce((sum, d) => sum + d.volume * (d.alcohol / 100) * 0.8, 0);
    const bacVal = total / (weight * r);
    setBac(bacVal.toFixed(2));
    // Výpočet času do střízlivosti
    const hours = bacVal / eliminationRate;
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    setSoberTime(`${h} h ${m} min`);
  };

  return (
    <div className="calculator-page" style={{display:"flex",justifyContent:"center"}}>
      <div style={{maxWidth:420,width:"100%"}}>
        <h2>Alkohol kalkulačka</h2>
        <div className="input-row">
          <input type="number" placeholder="Hmotnost (kg)" value={weight} onChange={e=>setWeight(e.target.value)} />
          <input type="number" placeholder="Výška (cm)" value={height} onChange={e=>setHeight(e.target.value)} />
          <select value={gender} onChange={e=>setGender(e.target.value)}>
            <option value="male">Muž</option>
            <option value="female">Žena</option>
          </select>
        </div>
        <div className="input-row" style={{marginBottom:12}}>
          <div style={{display:'flex',flexDirection:'column',gap:8,width:'100%'}}>
            <label htmlFor="start-time" style={{marginBottom:2,textAlign:'center',width:'100%'}}>Od:</label>
            <input id="start-time" type="time" value={start} onChange={e=>setStart(e.target.value)} style={{width:'100%'}} />
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:8,width:'100%',marginTop:12}}>
            <label htmlFor="end-time" style={{marginBottom:2,textAlign:'center',width:'100%'}}>Do:</label>
            <input id="end-time" type="time" value={end} onChange={e=>setEnd(e.target.value)} style={{width:'100%'}} />
          </div>
        </div>
        <div className="drinks-section">
          <button onClick={()=>setShowOffer(true)} className="offer-toggle-btn">➕ Přidat z nabídky</button>
          {showOffer && (
            <div className="modal-overlay" onClick={()=>setShowOffer(false)}>
              <div className="modal offer-modal" onClick={e=>e.stopPropagation()}>
                <div className="modal-header">
                  <h3>Vyberte si drink</h3>
                  <button className="modal-close" onClick={()=>setShowOffer(false)} aria-label="Zavřít">✕</button>
                </div>
                <div className="drink-offer-grid">
                  {predefinedDrinks.map((d,i)=>(
                    <div className="offer-small-card" key={i} onClick={()=>{addDrink(d);setShowOffer(false);}} tabIndex={0} role="button">
                      <div className="offer-card-image">
                        {d.image ? <img src={"/src/obrazky/"+d.image} alt={d.name} className="offer-card-img" /> : <span>{d.name.split(" ")[0]}</span>}
                      </div>
                      <div className="offer-small-body">
                        <div className="offer-small-name">{d.name}</div>
                        <div className="offer-small-meta">{d.volume} ml • {d.alcohol} %</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          <h3>Vlastní drink</h3>
          <DrinkForm addDrink={addDrink} />
          <h3>Přidané drinky</h3>
          <DrinkList drinks={drinks} removeDrink={removeDrink} editDrink={editDrink} />
        </div>
        <button className="calculate-btn" onClick={calculate}>Spočítat BAC</button>
        {bac && (
          <div style={{background:'#003366',color:'#fff',borderRadius:12,padding:24,marginTop:24,boxShadow:'0 2px 12px #0002',textAlign:'center'}}>
            <div style={{fontSize:22,fontWeight:600,marginBottom:8}}>Odhadované BAC: {bac} ‰</div>
            <div style={{marginBottom:16}}>Střízlivý budeš za: <b>{soberTime}</b></div>
            {/* Progress bar vizuálně ukazuje BAC (max 3.0) */}
            <div style={{background:'#fff',borderRadius:8,height:18,margin:'0 auto 12px',maxWidth:260,overflow:'hidden',boxShadow:'0 1px 4px #0001'}}>
              <div style={{height:'100%',width:`${Math.min(Number(bac)/3,1)*100}%`,background:'#0077ff',transition:'width 0.5s'}}></div>
            </div>
            <div style={{fontSize:13,opacity:0.8,marginBottom:8}}>(0 = střízlivý, 3+ = těžká opilost)</div>
            {(start || end) && (
              <div style={{marginTop:8,fontSize:15,color:"#e3eaff"}}>
                {start && <>Od: <b>{start}</b><br/></>}
                {end && <>Do: <b>{end}</b></>}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Calculator;