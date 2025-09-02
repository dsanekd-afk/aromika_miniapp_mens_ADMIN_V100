
export default async function handler(req, res){
  if(req.method !== "POST"){
    return res.status(405).json({error:"Method not allowed"});
  }
  try{
    const body = req.body || {};
    const TOKEN = process.env.TELEGRAM_BOT_TOKEN || "7998061365:AAHA974Bp6MzHJe3Xc0cO5TShnTgBzayQ7k";
    const CHAT_ID = process.env.TELEGRAM_ADMIN_CHAT_ID || "538375748";

    const lines = [];
    lines.push("🛍 Новый заказ");
    lines.push(`👤 Имя: ${body.name||"-"}`);
    lines.push(`📱 Контакт: ${body.phone||"-"}`);
    lines.push("— — — — —");
    (body.items||[]).forEach((it,idx)=>{
      lines.push(`${idx+1}. ${it.brand} / ${it.name}`);
      lines.push(`   Объем: ${it.volume}  •  Цена: ${it.price} ₽  •  Кол-во: ${it.qty||1}`);
    });
    lines.push("— — — — —");
    lines.push(`Итого: ${body.total||0} ₽`);

    const text = lines.join("\n");

    const tg = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ chat_id: CHAT_ID, text })
    });
    const result = await tg.json();
    if(!result.ok){
      console.error("Telegram error:", result);
      return res.status(500).json({success:false, error:"telegram_failed"});
    }
    return res.status(200).json({success:true});
  }catch(e){
    console.error(e);
    return res.status(500).json({success:false});
  }
}
