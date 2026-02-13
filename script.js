/* FLOATING HEARTS */
const hearts = document.getElementById("hearts");

setInterval(()=>{
  const h=document.createElement("div");
  h.className="heart";
  h.innerText=["🤍","💗","💖","💕"][Math.floor(Math.random()*4)];
  h.style.left=Math.random()*100+"vw";
  h.style.fontSize=12+Math.random()*22+"px";
  h.style.animationDuration=4+Math.random()*6+"s";
  hearts.appendChild(h);
  setTimeout(()=>h.remove(),10000);
},180);


/* BUTTON LOGIC */
const yesBtn=document.getElementById("yesBtn");
const noBtn=document.getElementById("noBtn");

let moved=false;
let scale=1;
let noClickCount=0;

/* changing messages */
const noMessages=[
"No",
"Are you sure?",
"Really sure?",
"Still no?",
"Think again 😶",
"Hmm… 🤍",
"Don’t rush it 🥺",
"You sure sure?",
"This hurts 😔",
"Okay… but why?",
"Maybe later?",
"I’ll wait 🙂",
"Last chance 😭",
"Please reconsider 🥲",
"You’re strong huh 😏",
"Fine… or YES? 💘"
];
let msgIndex=0;

function centerYes(){
  yesBtn.style.position="fixed";
  yesBtn.style.left="50%";
  yesBtn.style.top="50%";
}

function moveNo(){
  noBtn.style.position="fixed";
  noBtn.style.left=Math.random()*80+"vw";
  noBtn.style.top=Math.random()*80+"vh";
}

noBtn.onclick=()=>{
  noClickCount++;

  msgIndex=(msgIndex+1)%noMessages.length;
  noBtn.innerText=noMessages[msgIndex];

  if(!moved){ moved=true; centerYes(); }

  scale=Math.min(scale+.2,3);
  yesBtn.style.transform=`translate(-50%,-50%) scale(${scale})`;

  moveNo();
};


/* HEART BURST */
function burstHearts(){
  const r=yesBtn.getBoundingClientRect();
  const cx=r.left+r.width/2;
  const cy=r.top+r.height/2;

  for(let i=0;i<26;i++){
    const h=document.createElement("div");
    h.className="burst-heart";
    h.innerText="💖";
    h.style.left=cx+"px";
    h.style.top=cy+"px";

    const a=Math.random()*Math.PI*2;
    const d=80+Math.random()*140;

    h.style.setProperty("--x",Math.cos(a)*d+"px");
    h.style.setProperty("--y",Math.sin(a)*d+"px");

    document.body.appendChild(h);
    setTimeout(()=>h.remove(),900);
  }
}


/* FIREWORKS */
function fireworks(){
  for(let i=0;i<120;i++){
    const f=document.createElement("div");
    f.className="firework";
    f.style.left="50vw";
    f.style.top="50vh";

    const a=Math.random()*Math.PI*2;
    const d=120+Math.random()*260;

    f.style.setProperty("--x",Math.cos(a)*d+"px");
    f.style.setProperty("--y",Math.sin(a)*d+"px");

    const colors=["#ff4d6d","#ffd700","#fff","#ff69b4","#ff8fab"];
    f.style.background=colors[Math.floor(Math.random()*colors.length)];

    document.body.appendChild(f);
    setTimeout(()=>f.remove(),1600);
  }
}


/* TELEGRAM LOGGER */
function sendTelegram(){
  fetch("https://api.telegram.org/bot8362507335:AAHf3-QC_Skt_bvjWAmly1rdIhFoxpBuel8/sendMessage",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify({
      chat_id:"1637000970",
      text:`❤️ Valentine Page\nNo clicks: ${noClickCount}\nTime: ${new Date().toLocaleString()}`
    })
  });
}


/* YES CLICK */
yesBtn.onclick=()=>{
  sendTelegram();
  burstHearts();

  setTimeout(()=>{
    document.body.innerHTML=`
      <div style="
        height:100vh;
        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:center;
        text-align:center;
        background:linear-gradient(135deg,#ff9a9e,#fad0c4);
        font-family:'Dancing Script',cursive;
        color:white;
      ">
        <h1 style="font-size:52px;margin-bottom:20px;">
          Yay 💖<br>You just made my day!
        </h1>

        <img src="love.gif"
             style="width:260px;max-width:80vw;border-radius:20px;margin-bottom:20px;">

        <audio autoplay loop>
          <source src="song.mp3" type="audio/mpeg">
        </audio>
      </div>
    `;

    setTimeout(fireworks,200);
  },900);
};
