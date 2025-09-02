
import { useMemo, useState } from "react";

export default function ProductCard({ p, onAdd }){
  const [vol, setVol] = useState(Object.keys(p.volumes||{})[0] || "10");
  const price = useMemo(()=> (p.volumes?.[vol] ?? 0), [vol, p]);

  const volumeLabel = (key)=>{
    const map = { "10":"10 мл","20":"20 мл","30":"30 мл","50":"50 мл","car6":"Авто 6 мл","diff50":"Диффузор 50 мл" };
    return map[key] || key;
  };

  return (
    <div className="card">
      <img className="thumb" src={p.image} alt={p.name} />
      <div className="brand">{p.brand}</div>
      <h3>{p.name}</h3>
      <div className="badges">
        <span className={`badge ${p.inStock ? "success" : "danger"}`}>{p.inStock ? "В наличии" : "Нет в наличии"}</span>
        <span className="badge">{p.gender}</span>
      </div>

      <select className="select" value={vol} onChange={(e)=>setVol(e.target.value)}>
        {Object.keys(p.volumes||{}).map(k=>(<option key={k} value={k}>{volumeLabel(k)} — {p.volumes[k]} ₽</option>))}
      </select>

      <div className="row" style={{marginTop:10}}>
        <strong>{price} ₽</strong>
        <button className="btn gold" disabled={!p.inStock} onClick={()=>onAdd?.(p, vol, price)}>
          В корзину
        </button>
      </div>
    </div>
  );
}
