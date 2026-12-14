// GANTI TULISAN DI SINI (maksimal 6 karakter per baris)
const BARIS1='LOVE U';
const BARIS2='NTUT';

const c=document.querySelector('canvas').getContext('2d');
const O='#4a2c3f',F='#f6a85b',K='#fff1dc';
// gambar bentuk per piksel dengan garis tepi
function shape(test,fill){
  for(let y=0;y<68;y++)for(let x=0;x<64;x++){
    if(!test(x,y))continue;
    const edge=![[1,0],[-1,0],[0,1],[0,-1]].every(([a,b])=>test(x+a,y+b));
    c.fillStyle=edge?O:fill;c.fillRect(x,y,1,1);
  }
}
const oval=(cx,cy,rx,ry)=>(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
const tri=(cx,top,h)=>(x,y)=>y>=top&&y<=top+h&&Math.abs(x-cx)<=(y-top)*.7;
const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};

shape(oval(52,51,6,11),F);              // ekor
shape(oval(32,52,17,14),F);             // badan
shape(tri(15,2,16),F);shape(tri(49,2,16),F); // telinga
box(14,9,3,6,'#ff9db0');box(48,9,3,6,'#ff9db0');
shape(oval(32,23,23,17),F);             // kepala
box(29,8,2,6,'#d9772f');box(33,7,2,8,'#d9772f');
shape(oval(32,30,11,7),K);              // moncong
[20,41].forEach(x=>{box(x,21,3,5,O);box(x,21,1,2,'#fff')});
box(30,27,4,2,'#e8607a');               // hidung
[[31,29],[31,30],[30,31],[29,31],[32,30],[33,31],[34,31]].forEach(p=>box(...p,1,1,O));
box(13,29,4,2,'#ff8f9f');box(47,29,4,2,'#ff8f9f');

// hati
shape((x,y)=>{const a=(x-31.5)/19,b=(50-y)/15;return (a*a+b*b-1)**3-a*a*b**3<=0},'#e83e66');
// huruf 3x5: tiap angka = satu baris piksel
const G={A:'25755',B:'65656',C:'34443',D:'65556',E:'74747',F:'74744',G:'34553',H:'55755',I:'72227',J:'11152',K:'55655',L:'44447',M:'57755',N:'65555',O:'75557',P:'65644',Q:'25573',R:'65655',S:'34216',T:'72222',U:'55557',V:'55552',W:'55775',X:'55255',Y:'55222',Z:'71247','!':'22202','?':'61202'};
function tulis(t,y){
  t=[...t.toUpperCase()].filter(h=>G[h]||h===' ').slice(0,6);
  const w=t.reduce((s,h)=>s+(h===' '?2:4),-1);
  let x=Math.round(32-w/2);
  for(const h of t){
    if(h===' '){x+=2;continue}
    [...G[h]].forEach((v,r)=>[4,2,1].forEach((bit,k)=>{if(v&bit)box(x+k,y+r,1,1,'#fff')}));
    x+=4;
  }
}
tulis(BARIS1,41);tulis(BARIS2,48);
shape(oval(14,49,6,5),F);shape(oval(50,49,6,5),F); // tangan
shape(oval(22,64,7,3.5),K);shape(oval(42,64,7,3.5),K); // kaki

document.querySelector('button').onclick=e=>{
  const r=e.currentTarget.getBoundingClientRect();
  for(let i=0;i<8;i++){
    const s=document.createElement('span');
    s.className='h';s.textContent='♥';
    s.style.left=r.left+Math.random()*r.width+'px';
    s.style.top=r.top+r.height*(.4+Math.random()*.4)+'px';
    document.body.append(s);setTimeout(()=>s.remove(),1600);
  }
};
