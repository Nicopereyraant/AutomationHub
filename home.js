// Two pixel landscapes with the same horizon as the course headers.
function panorama(id, city) {
  const c = $(id).getContext('2d');
  let seed=city?117:28;
  const rand=n=>Math.floor((seed=seed*16807%2147483647)*n/2147483647);
  function box(color,x,y,w,h){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
  const sky=c.createLinearGradient(0,0,0,61);
  (city?['#3a2855','#995584','#f6817a','#ffcc86']:['#202d5c','#3f6c99','#6bd6d0','#fff6b0']).forEach((color,i)=>sky.addColorStop(i/3,color));
  box(sky,0,0,300,78);
  for(let i=0;i<84;i++){
    const x=rand(300),y=rand(36);
    box('#ffffffb0',x,y,1,1);
    if(i%12===0){box('#ffffffbf',x-1,y,3,1);box('#ffffffbf',x,y-1,1,3)}
  }
  const sun=city?100:195;
  for(let i=-14;i<=14;i++){
    let w=Math.round(Math.sqrt(210-i*i));
    box(city?'#ffe39d':'#ffffda',sun-w,32+i,w*2,1);
  }
  for(let i=0;i<40;i++)box('#fff5de45',rand(300),22+rand(23),rand(28)+4,1);
  if(city){
    for(let k=0;k<3;k++){
      for(let x=-3;x<300;){
        const w=6+rand(9)+k*3, h=10+rand(17)+k*5, y=56-h+8*k;
        const color=['#ac5878','#673d69','#352950'][k];
        box(color,x,y,w,78-y);box(color,x+2,y-2,w-5,2);
        if(rand(3)===0){box(color,x+4,y-9,1,8);box('#ff9b80',x+4,y-9,1,1)}
        for(let a=x+2;a<x+w-2;a+=3)for(let b=y+2;b<73;b+=4)if(rand(4)===0)box(rand(2)?'#ffd18a':'#e97882',a,b,1+rand(2),2);
        x+=w+rand(5);
      }
    }
    for(const [x,y] of [[37,28],[225,22],[251,40]]){
      box('#1c1c37',x,y,14,78-y);box('#1c1c37',x+3,y-4,8,5);
      box('#1c1c37',x+6,y-15,1,13);box('#ff9179',x+6,y-15,1,1);
      for(let row=y+2;row<72;row+=4)box(rand(3)?'#a35378':'#ffd292',x+2,row,9,1);
    }
    box('#191832',0,68,300,10);
    for(let x=0;x<300;x+=24)box('#ffb17f',x,70,12,1);
  }else{
    for(let x=0;x<300;x++){
      const y=22+Math.abs(x%78-39)*.65+rand(3);
      box('#5582ac',x,y,1,70);if(y<30)box('#b3e4ef',x,y,1,rand(4)+2);
      box('#34577d',x,47+9*Math.cos(x/15)+rand(3),1,50);
      box('#203954',x,56+5*Math.sin(x/13)+rand(3),1,50);
    }
    box('#418899',0,60,300,18);
    for(let i=0;i<120;i++) box(rand(2)?'#65adba':'#2c6782',rand(300),60+rand(18),rand(13)+2,1);
    for(let i=0;i<22;i++) box('#ffeda0',sun-9+rand(18),60+rand(18),rand(9)+1,1);
    for(let x=0;x<300;x+=2){
      const y=85-Math.abs(152-x)*.18;
      box('#112439',x,y,2,50);
      if(y<72 && !rand(2)){
        const h=rand(17)+Math.round((73-y)*1.3);
        for(let i=0;i<h;i++){
          const w=Math.floor((i+i%6)*.18);
          box('#112439',x-w,y-h+i,w*2+1,1);
        }
      }
    }
  }
}
panorama('mountains',false);
panorama('city',true);
function progress(id,key,total) {
  let n=0;
  try{
    const done=JSON.parse(localStorage.getItem(key))?.done;
    if(Array.isArray(done)) n=Math.min(total,new Set(done).size);
  }catch{$('local').textContent='El navegador no pudo leer el progreso guardado.'}
  const label=n===0?'Empezar curso':n===total?'Repasar curso':'Continuar';
  $(id).innerHTML='<div class="track"><div style="width:'+100*n/total+'%"></div></div><div class="row"><span>'+n+' de '+total+' resueltos</span><span class="cta">'+label+icon('right')+'</span></div>';
}
function refreshHub(){
  progress('py-progress','automationhub.python.v1',51);
  progress('n-progress','automationhub.n8n.course.v1',24);
}
refreshHub();
window.addEventListener('pageshow',refreshHub);
window.addEventListener('storage',refreshHub);
