
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head><meta name="viewport" content="width=device-width, initial-scale=1">
<title>TM AI</title>
<style>
body{background:black;color:white;font-family:sans-serif;text-align:center;padding:10px}
#box{max-width:400px;margin:auto;background:#111;border-radius:15px;padding:15px;text-align:left;height:400px;overflow-y:auto}
.me{text-align:right;color:#25D366;margin:8px}
.bot{color:white;margin:8px}
input{width:70%;padding:12px;border-radius:20px;border:none}
button{padding:12px 18px;border:none;border-radius:20px;background:#25D366;color:white;font-weight:bold}
</style>
</head>
<body>
<h1>🔥 TM AI 🔥</h1>
<p>Chat na mina sweswi!</p>
<div id="box"><div class="bot"><b>TM AI:</b> Hello! Ni TM AI ya Thabang! U njhani? 👋</div></div><br>
<input id="msg" placeholder="Tsala la..."><button onclick="send()">Rhumela</button>
<script>
function send(){
  let m=document.getElementById('msg').value;
  if(!m) return;
  let box=document.getElementById('box');
  box.innerHTML+='<div class="me"><b>Wena:</b> '+m+'</div>';
  let low=m.toLowerCase();
  let reply="Ni twisisa! Vutisa mi swin'wana. Ni ta ku pfuna ka hinkwaswo! 🔥";
  if(low.includes('hello')||low.includes('hi')||low.includes('xewani')) reply="Xewani! Ni tsakile ku ku vona! U lava ku pfuniwa hi yini namuntlha?";
  else if(low.includes('wena u mani')||low.includes('who are you')) reply="Ni TM AI! Ni endlwe hi Thabang Mashele! Ni bot yo tlhariha kutlula hinkwaswo ka Afrika Dzonga! 🇿🇦";
  else if(low.includes('u njhani')||low.includes('how are you')) reply="Ni kahle ngopfu! Wena u njhani? Ku famba njhani ka Mbombela?";
  else if(low.includes('rhandza')||low.includes('love')) reply="Na mina ni ku rhandza! ❤️ U munhu wa nkoka!";
  else if(low.includes('ndza ku')) reply="Hi swona! Hi ta ya emahlweni hi ku aka TM AI yi va leyikulu!";
  setTimeout(()=>{ box.innerHTML+='<div class="bot"><b>TM AI:</b> '+reply+'</div>'; box.scrollTop=box.scrollHeight; },500);
  document.getElementById('msg').value='';
  box.scrollTop=box.scrollHeight;
}
</script>
</body>
</html>
  `);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('TM AI yi tirha'));
