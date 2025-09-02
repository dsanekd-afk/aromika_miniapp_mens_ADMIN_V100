
import { useEffect, useState } from "react";

export default function Reviews(){
  const [text,setText]=useState("");
  const [items,setItems]=useState([]);
  useEffect(()=>{ setItems(JSON.parse(localStorage.getItem("aromika_reviews")||"[]")); },[]);
  const submit=(e)=>{
    e.preventDefault();
    if(!text.trim()) return;
    const next=[{text, date:new Date().toLocaleString()} , ...items];
    setItems(next);
    localStorage.setItem("aromika_reviews", JSON.stringify(next));
    setText("");
    alert("Спасибо! Отзыв добавлен.");
  };
  return (<div className="container">
    <h2>Отзывы</h2>
    <form className="form" onSubmit={submit}>
      <textarea rows={4} className="input" placeholder="Ваш отзыв..." value={text} onChange={e=>setText(e.target.value)} />
      <button className="btn gold">Отправить</button>
    </form>
    <div style={{height:8}}/>
    {items.map((r,i)=>(<div key={i} className="card" style={{marginBottom:10}}>
      <div className="small">{r.date}</div><div>{r.text}</div>
    </div>))}
  </div>);
}
