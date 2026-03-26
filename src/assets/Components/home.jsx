

import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page" style={{padding:"32px 8px",textAlign:"center"}}>
      <h1 style={{fontSize:36,marginBottom:8}}>🍺 Alkohol Kalkulačka</h1>
      <p style={{fontSize:18,marginBottom:32}}>Jednoduchý výpočet alkoholu v krvi. Vyber si drinky, zadej údaje a zjisti svůj BAC i čas do střízlivosti.</p>
      <div className="home-grid" style={{display:"flex",gap:24,justifyContent:"center",flexWrap:"wrap",marginBottom:32}}>
        <div className="home-card" style={{background:"#1e3c72",color:"#fff",borderRadius:16,padding:24,boxShadow:"0 2px 12px #0001",minWidth:180,maxWidth:220,flex:1}}>
          <div className="card-icon" style={{fontSize:32,marginBottom:8}}>📊</div>
          <h3 style={{marginBottom:8}}>Přesný výpočet</h3>
          <p style={{fontSize:15}}>Vědecky podložený algoritmus pro výpočet BAC</p>
        </div>
        <div className="home-card" style={{background:"#1e3c72",color:"#fff",borderRadius:16,padding:24,boxShadow:"0 2px 12px #0001",minWidth:180,maxWidth:220,flex:1}}>
          <div className="card-icon" style={{fontSize:32,marginBottom:8}}>🍹</div>
          <h3 style={{marginBottom:8}}>Různé drinky</h3>
          <p style={{fontSize:15}}>Předdefinovaná databáze 20+ populárních nápojů</p>
        </div>
        <div className="home-card" style={{background:"#1e3c72",color:"#fff",borderRadius:16,padding:24,boxShadow:"0 2px 12px #0001",minWidth:180,maxWidth:220,flex:1}}>
          <div className="card-icon" style={{fontSize:32,marginBottom:8}}>⏱️</div>
          <h3 style={{marginBottom:8}}>Čas do nuly</h3>
          <p style={{fontSize:15}}>Odhadni si, kdy se ti alkohol vyčistí z krve</p>
        </div>
      </div>
      <Link to="/calculator">
        <button style={{fontSize:18,padding:"12px 32px",borderRadius:8,background:"#1e3c72",color:"white",border:"none",cursor:"pointer"}}>Jít na kalkulačku</button>
      </Link>
    </div>
  );
}

export default Home;