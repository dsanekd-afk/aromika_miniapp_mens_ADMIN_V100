
import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";

const CATS = ["Мужские","Женские","Unisex"];

export default function Home(){
  const [active,setActive] = useState("Мужские");
  const [all,setAll] = useState([]);
  const [cart,setCart] = useState([]);
  const [showOrder,setShowOrder] = useState(false);
  const [name,setName] = useState("");
  const [phone,setPhone] = useState("");

  useEffect(()=>{ fetch("/data/products.json").then(r=>r.json()).then(setAll); },[]);
  useEffect(()=>{ const s = JSON.parse(localStorage.getItem("aromika_cart")||"[]"); setCart(s); },[]);
  useEffect(()=>{ localStorage.setItem("aromika_cart", JSON.stringify(cart)); },[cart]);

  const list = useMemo(()=>{
    const g = active==="Мужские"?"MAN":active==="Женские"?"WOMAN":"UNISEX";
    return all.filter(p=>p.gender===g);
  },[active,all]);

  const addToCart = (p, vol, price)=>{
    const label = { "10":"10 мл","20":"20 мл","30":"30 мл","50":"50 мл","car6":"Авто 6 мл","diff50":"Диффузор 50 мл" }[vol] || vol;
    setCart(prev=>[...prev, { id: p.brand+" "+p.name+" "+vol, brand:p.brand, name:p.name, volume:label, price, qty:1 }]);
  };

  const total = cart.reduce((s,i)=>s+(i.price||0)*(i.qty||1),0);

  const openOrder = ()=>{
    if(cart.length===0){ alert("Корзина пуста"); return; }
    setShowOrder(true);
  };

  const sendOrder = async ()=>{
    if(!name.trim() || !phone.trim()){
      alert("Укажите имя и телефон/Telegram @");
      return;
    }
    const order = { name, phone, items: cart, total };
    try{
      const res = await fetch("/api/order",{ method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(order) });
      const data = await res.json();
      if(res.ok && data.success){
        alert("✨Спасибо за заказ в Aromika_Perfume! Мы скоро свяжемся с Вами✨");
        setCart([]); localStorage.removeItem("aromika_cart");
        setShowOrder(false); setName(""); setPhone("");
      }else{
        alert("Не удалось отправить заказ. Попробуйте позже.");
      }
    }catch(e){
      alert("Ошибка сети. Попробуйте позже.");
    }
  };

  return (
    <div className="container">
      <div className="nav">
        <h3 style={{display:"flex",alignItems:"center",gap:8,margin:0}}><span className="brand-badge" /> Aromika Perfume</h3>
        <div className="tabs" role="tablist" aria-label="Навигация">
          {CATS.map(c=>(<button key={c} className={`tab ${active===c?"active":""}`} onClick={()=>setActive(c)}>{c}</button>))}
          <a className="tab" href="/reviews">Отзывы</a>
          <a className="tab" href="/about">О компании</a>
          <a className="tab" href="/admin">Админ</a>
        </div>
      </div>

      <div className="header-hero">
        <div>
          <div style={{fontWeight:700,marginBottom:4}}>Каталог ароматов</div>
          <div className="small">Все ароматы созданы по мотивам известных брендов и не являются оригиналом.</div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <img src="/images/perfumes/bottle_men.png" alt="men" />
          <img src="/images/perfumes/bottle_women.png" alt="women" />
          <img src="/images/perfumes/bottle_unisex.png" alt="unisex" />
        </div>
      </div>

      <div className="grid">
        {list.map(p=>(<ProductCard key={p.brand+p.name} p={p} onAdd={addToCart}/>))}
      </div>

      <div className="toolbar" aria-live="polite">
        <div><strong>Корзина:</strong> {cart.length} поз. — {total} ₽</div>
        <button className="btn gold" onClick={openOrder}>Оформить</button>
      </div>

      {showOrder && (
        <div className="modal" onClick={()=>setShowOrder(false)}>
          <div className="sheet" onClick={e=>e.stopPropagation()}>
            <div className="row">
              <strong>Оформление заказа</strong>
              <button className="close" onClick={()=>setShowOrder(false)}>✕</button>
            </div>
            <div className="small">Позиции: {cart.length} • Итого: {total} ₽</div>
            <div style={{height:10}}/>
            <input className="input" placeholder="Имя" value={name} onChange={e=>setName(e.target.value)} />
            <input className="input" placeholder="Телефон или @telegram" value={phone} onChange={e=>setPhone(e.target.value)} />
            <button className="btn gold" onClick={sendOrder}>Отправить заказ</button>
          </div>
        </div>
      )}

      <p className="disclaimer">* По мотивам известных брендов. Не является оригинальным продуктом брендов-первоисточников. Aromika работает с 2023 года и поставляет только качественный продукт.</p>
      <div className="footer">© Aromika Perfume, 2023—{new Date().getFullYear()}</div>
    </div>
  );
}
