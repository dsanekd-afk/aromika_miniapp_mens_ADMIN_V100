
import { useEffect, useState } from "react";

export default function Admin(){
  const [pass,setPass]=useState("");
  const [ok,setOk]=useState(false);
  const [list,setList]=useState([]);
  useEffect(()=>{ fetch("/data/products.json").then(r=>r.json()).then(setList); },[]);
  const check=()=> setOk(pass === (process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "aromika2025"));
  const toggle=(i)=>{ const n=[...list]; n[i].inStock=!n[i].inStock; setList(n); };
  const save=()=>{
    const blob = new Blob([JSON.stringify(list,null,2)],{type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download="products.json"; a.click();
    URL.revokeObjectURL(url);
  };
  if(!ok) return (<div className="container"><h2>Админ-панель</h2><input className="input" type="password" placeholder="Пароль (по умолчанию aromika2025)" value={pass} onChange={e=>setPass(e.target.value)}/><div style={{height:8}}/><button className="btn gold" onClick={check}>Войти</button><p className="small">Изменения сохраняются через экспорт JSON и замену файла <code>/public/data/products.json</code> перед деплоем.</p></div>);
  return (<div className="container">
    <h2>Каталог</h2>
    <table className="table"><thead><tr><th>#</th><th>Бренд</th><th>Название</th><th>Пол</th><th>В наличии</th></tr></thead>
      <tbody>{list.map((p,i)=>(<tr key={i}><td>{i+1}</td><td>{p.brand}</td><td>{p.name}</td><td>{p.gender}</td><td><button className="btn" onClick={()=>toggle(i)}>{p.inStock?"✅":"❌"}</button></td></tr>))}</tbody>
    </table>
    <div style={{height:10}}/>
    <button className="btn gold" onClick={save}>Скачать JSON (products.json)</button>
  </div>);
}
