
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
<p>Chat with me now!</p>
<div id="box"><div class="bot"><b>TM AI:</b> Hello! I'm TM AI by Thabang! How are you? 👋</div></div><br>
<input id="msg" placeholder="Type here..."><button onclick="send()">Send</button>
<script>
function send(){
  let m=document.getElementById('msg').value;
  if(!m) return;
  let box=document.getElementById('box');
  box.innerHTML+='<div class="me"><b>You:</b> '+m+'</div>';
  let low=m.toLowerCase();
  let reply="I understand! Ask me anything else. I will help you with everything! 🔥";
  if(low.includes('hello')||low.includes('hi')) reply="Hello! So happy to see you! What do you want help with today?";
  else if(low.includes('who are you')) reply="I'm TM AI! Created by Thabang Mashele! The smartest bot in South Africa! 🇿🇦";
  else if(low.includes('how are you')) reply="I'm great! How are you? How is it going in Mbombela?";
  else if(low.includes('love')) reply="I love you too! ❤️ You are an important person!";
  else if(low.includes('thank')) reply="You are welcome! Anytime my friend!";
  else if(low.includes('your name')) reply="My name is TM AI! TM means Thabang Mashele!";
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
app.listen(PORT, () => console.log('TM AI is running'));
