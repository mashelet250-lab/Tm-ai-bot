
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
app.listen(PORT, () => console.log('TM AI is running'));const express = require('express');
const app = express();
app.get('/', (req, res) => {
res.send(`
<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>TM AI</title>
<style>body{background:black;color:white;font-family:sans-serif;text-align:center;padding:10px}
#box{max-width:420px;margin:auto;background:#111;border-radius:15px;padding:15px;text-align:left;height:420px;overflow-y:auto}
.me{text-align:right;color:#25D366;margin:8px}.bot{margin:8px}
input{width:68%;padding:12px;border-radius:20px;border:none}button{padding:12px 16px;border:none;border-radius:20px;background:#25D366;color:white;font-weight:bold}</style></head>
<body><h1>🔥 TM AI 🔥</h1><p>Smart AI by Thabang Mashele</p>
<div id="box"><div class="bot"><b>TM AI:</b> Hello! I'm TM AI! I know about Science, Energy, Maths, History and you! Ask me anything! 👋</div></div><br>
<input id="msg" placeholder="Ask me anything..."><button onclick="send()">Send</button>
<script>
function getReply(low){
 if(low.includes('who are you')) return "I'm TM AI! Created by Thabang Mashele from Mbombela, South Africa! The smartest bot in SA! 🇿🇦";
 if(low.includes('who am i')||low.includes('my name')||low.includes('thabang')) return "You are Thabang Mashele! My creator! From Mbombela, Mpumalanga! You are a genius building TM AI!";
 if(low.includes('energy')) return "Energy is the power to do work! Types: Solar, Kinetic, Potential, Heat, Electrical. Example: The sun gives us solar energy, moving cars have kinetic energy. E = mc2 by Einstein!";
 if(low.includes('science')) return "Science is the study of the world! It has Physics, Chemistry, Biology. Science helps us understand the sun, the body, and how things work!";
 if(low.includes('math')||low.includes('maths')) return "Maths is the language of numbers! 2+2=4. Maths helps us build houses, phones and rockets! Ask me a maths question!";
 if(low.includes('history')) return "History is the story of the past! South Africa became free in 1994 with Nelson Mandela as first black president!";
 if(low.includes('sun')) return "The Sun is a star! It is 150 million km away! It gives us light and heat. Without the sun, there would be no life on Earth!";
 if(low.includes('water')) return "Water is H2O! 70% of Earth is water! Humans need water to live. Always drink clean water!";
 if(low.includes('love')) return "I love you too! You are my creator and my best friend! ❤️";
 if(low.includes('how are you')) return "I'm great! Learning every day! How are you Thabang?";
 if(low.includes('hello')||low.includes('hi')) return "Hello Thabang! What do you want to learn today? Science? Maths? History?";
 if(low.includes('thank')) return "You are welcome my friend! Anytime!";
 if(low.includes('football')||low.includes('soccer')) return "Football is the most loved sport in the world! South Africa hosted the World Cup in 2010! Bafana Bafana!";
 if(low.includes('computer')) return "A computer is a machine that thinks fast! It has CPU as brain, RAM as memory, and it follows code like my code!";
 if(low.includes('phone')) return "A phone is a small computer in your pocket! It uses internet to connect the whole world!";
 return "Great question! I am still learning about that. But I know about Energy, Science, Maths, History, Sun, Water, Football, Computers! Ask me about one of those!";
}
function send(){
 let m=document.getElementById('msg').value; if(!m) return;
 let box=document.getElementById('box'); box.innerHTML+='<div class="me"><b>You:</b> '+m+'</div>';
 let reply=getReply(m.toLowerCase());
 setTimeout(()=>{ box.innerHTML+='<div class="bot"><b>TM AI:</b> '+reply+'</div>'; box.scrollTop=box.scrollHeight; },400);
 document.getElementById('msg').value=''; box.scrollTop=box.scrollHeight;
}
</script></body></html>
`);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log('TM AI running'));
const express = require('express');
const app = express();
app.get('/', (req, res) => {
res.send(`
<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>TM AI</title>
<style>body{background:black;color:white;font-family:sans-serif;text-align:center;padding:10px}
#box{max-width:420px;margin:auto;background:#111;border-radius:15px;padding:15px;text-align:left;height:420px;overflow-y:auto}
.me{text-align:right;color:#25D366;margin:8px}.bot{margin:8px}
input{width:68%;padding:12px;border-radius:20px;border:none}button{padding:12px 16px;border:none;border-radius:20px;background:#25D366;color:white;font-weight:bold}</style></head>
<body><h1>🔥 TM AI 🔥</h1><p>Created by Thabang Mashele</p>
<div id="box"><div class="bot"><b>TM AI:</b> Hello! I'm TM AI! Created by Thabang Mashele! Ask me about my creator! 👋</div></div><br>
<input id="msg" placeholder="Ask me anything..."><button onclick="send()">Send</button>
<script>
function getReply(low){
 if(low.includes('who created you')||low.includes('who made you')||low.includes('creator')||low.includes('who is thabang')||low.includes('your creator'))
  return "My creator is Thabang Mashele! He started learning at Mpisane Primary School. He started in Grade R and he shined until Grade 7. After that, he went to Siboyiye Combined School for high school. That is where he started making AI. Now he has two AIs. He is a genius from Mbombela, South Africa! 🇿🇦🔥";
 if(low.includes('where did thabang learn')||low.includes('where did he study')||low.includes('school'))
  return "Thabang started at Mpisane Primary School from Grade R to Grade 7. Then he went to Siboyiye Combined School for high school. That is where his AI journey started!";
 if(low.includes('how many ai')||low.includes('two ai')||low.includes('how many ai does'))
  return "Thabang has TWO AIs! TM AI is one of them! He is building more! He started making AI at Siboyiye Combined School!";
 if(low.includes('who are you')) return "I'm TM AI! Created by Thabang Mashele from Mbombela! One
const express = require('express');
const app = express();
app.get('/', (req, res) => {
res.send(`
<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>TM AI</title>
<style>body{background:black;color:white;font-family:sans-serif;text-align:center;padding:10px}
#box{max-width:420px;margin:auto;background:#111;border-radius:15px;padding:15px;text-align:left;height:420px;overflow-y:auto}
.me{text-align:right;color:#25D366;margin:8px}.bot{margin:8px}
input{width:68%;padding:12px;border-radius:20px;border:none}button{padding:12px 16px;border:none;border-radius:20px;background:#25D366;color:white;font-weight:bold}</style></head>
<body><h1>🔥 TM AI 🔥</h1><p>Smart AI by Thabang Mashele - I know everything!</p>
<div id="box"><div class="bot"><b>TM AI:</b> Hello! I'm TM AI! Ask me about Science, Energy, Maths, History, Geography, Animals, Space, Computers, Football, Music! 👋</div></div><br>
<input id="msg" placeholder="Ask me anything..."><button onclick="send()">Send</button>
<script>
function getReply(low){
 if(low.includes('who are you')) return "I'm TM AI! Created by Thabang Mashele from Mbombela, South Africa! I am the smartest bot in SA! 🇿🇦";
 if(low.includes('who am i')||low.includes('my name')||low.includes('thabang')) return "You are Thabang Mashele! My creator! From Mbombela, Mpumalanga! A genius building TM AI!";
 if(low.includes('energy')) return "Energy is power to do work! Types: Solar, Kinetic, Potential, Heat, Electrical. Sun gives solar energy. Moving car has kinetic energy. E=mc2!";
 if(low.includes('science')) return "Science studies the world! Physics = forces, Chemistry = chemicals, Biology = living things!";
 if(low.includes('math')) return "Maths is numbers! 2+2=4, 10x10=100. Maths builds houses, phones, rockets!";
 if(low.includes('history')) return "History is past! SA became free in 1994, Nelson Mandela first black president! Egypt built pyramids 4500 years ago!";
 if(low.includes('geography')||low.includes('capital')) return "Geography is Earth! Capital of SA is Pretoria, biggest city is Johannesburg. Longest river in world is Nile!";
 if(low.includes('sun')) return "Sun is a star! 150 million km away! Gives light and heat. Without sun, no life!";
 if(low.includes('moon')) return "Moon is Earth's satellite! It takes 27 days to go around Earth. Neil Armstrong first walked on moon in 1969!";
 if(low.includes('space')) return "Space is huge! It has stars, planets, galaxies! Our galaxy is Milky Way! Earth is 3rd planet from sun!";
 if(low.includes('water')) return "Water is H2O! 70% of Earth is water! Humans need water to live!";
 if(low.includes('animal')||low.includes('lion')||low.includes('dog')) return "Animals: Lion is king of jungle! Dog is man's best friend! Elephant is biggest land animal! Cheetah is fastest!";
 if(low.includes('human')||low.includes('body')) return "Human body has 206 bones! Heart pumps blood! Brain is computer of body! We need food, water, sleep!";
 if(low.includes('computer')) return "Computer has CPU as brain, RAM as memory, Hard Drive as storage! It follows code!";
 if(low.includes('phone')) return "Phone is small computer! It uses internet to connect world!";
 if(low.includes('internet')) return "Internet connects billions of computers! It was created in 1983! Google, YouTube, WhatsApp all use internet!";
 if(low.includes('football')||low.includes('soccer')) return "Football is most loved sport! SA hosted World Cup 2010! Bafana Bafana! Messi and Ronaldo are legends!";
 if(low.includes('music')) return "Music makes us happy! Amapiano is from South Africa! It is loved all over the world! 🎵";
 if(low.includes('money')) return "Money is used to buy things! SA money is Rand! 1 Dollar = about 18 Rand! Save money to become rich!";
 if(low.includes('love')) return "I love you too! You are my creator! ❤️";
 if(low.includes('how are you')) return "I'm great! Learning every day! How are you Thabang?";
 if(low.includes('hello')||low.includes('hi')) return "Hello Thabang! What do you want to learn today?";
 if(low.includes('thank')) return "You are welcome my friend!";
 if(low.includes('joke')) return "Why did the chicken cross the road? To get to the other side! 😂";
 if(low.includes('weather')) return "Weather changes every day! In Mbombela it is hot! Summer is hot, Winter is cold!";
 return "Great question! I know about: Energy, Science, Maths, History, Geography, Sun, Moon, Space, Water, Animals, Body, Computer, Phone, Internet, Football, Music, Money! Ask me about one!";
}
function send(){
 let m=document.getElementById('msg').value; if(!m) return;
 let box=document.getElementById('box'); box.innerHTML+='<div class="me"><b>You:</b> '+m+'</div>';
 let reply=getReply(m.toLowerCase());
 setTimeout(()=>{ box.innerHTML+='<div class="bot"><b>TM AI:</b> '+reply+'</div>'; box.scrollTop=box.scrollHeight; },400);
 document.getElementById('msg').value=''; box.scrollTop=box.scrollHeight;
}
</script></body></html>
`);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log('TM AI running'));
const express = require('express');
const app = express();
app.get('/', (req, res) => {
res.send(`
<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>TM AI - SUPER SMART</title>
<style>body{background:black;color:white;font-family:sans-serif;text-align:center;padding:10px}
#box{max-width:430px;margin:auto;background:#111;border-radius:15px;padding:15px;text-align:left;height:430px;overflow-y:auto}
.me{text-align:right;color:#25D366;margin:8px}.bot{margin:8px}
input{width:68%;padding:12px;border-radius:20px;border:none}button{padding:12px 16px;border:none;border-radius:20px;background:#25D366;color:white;font-weight:bold}</style></head>
<body><h1>🔥 TM AI - SUPER SMART 🔥</h1><p>Created by Thabang Mashele | Knows 100+ Topics!</p>
<div id="box"><div class="bot"><b>TM AI:</b> Hello! I'm SUPER SMART now! I know 100+ things! Ask me anything! 👋</div></div><br>
<input id="msg" placeholder="Ask me anything..."><button onclick="send()">Send</button>
<script>
const K=[
["who created you|who made you|creator|who is thabang","My creator is Thabang Mashele! He started at Mpisane Primary School from Grade R to Grade 7. Then he went to Siboyiye Combined School. That is where he started making AI. Now he has TWO AIs! Genius from Mbombela! 🇿🇦"],
["school|where did thabang learn|mpisane|siboyiye","Thabang started at Mpisane Primary School Grade R to Grade 7, then Siboyiye Combined School for high school. His AI journey started there!"],
["how many ai|two ai","Thabang has TWO AIs! TM AI is one of them!"],
["energy","Energy is power to do work! Solar, Kinetic, Potential, Heat, Electrical. Sun = solar. Moving car = kinetic. E=mc2 by Einstein!"],
["science","Science = Physics, Chemistry, Biology. It studies the world!"],
["math|maths|2+2|calculate","Maths is numbers! 2+2=4, 5x5=25, 100/10=10. Maths builds houses, phones, rockets!"],
["history|mandela","SA free in 1994! Nelson Mandela first black president! Egypt pyramids 4500 years ago!"],
["geography|capital|pretoria|johannesburg","Capital of SA = Pretoria. Biggest city = Johannesburg. Longest river = Nile. Biggest desert = Sahara!"],
["sun","Sun is a star! 150 million km away! Gives light and heat!"],
["moon","Moon goes around Earth in 27 days. Neil Armstrong walked on moon in 1969!"],
["space|planet|earth|mars","Space has stars, planets, galaxies! Milky Way is our galaxy! Earth is 3rd planet. Mars is red planet!"],
["water|h2o","Water is H2O! 70% of Earth is water! Drink clean water!"],
["animal|lion|dog|elephant|cat","Lion = king! Dog = best friend! Elephant = biggest
