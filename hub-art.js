const $ = id => document.getElementById(id);
const paths = {
  book:'M12 6Q7 2 2 5V20Q7 17 12 21Q17 17 22 20V5Q17 2 12 6V21',
  routes:'M5 7a2 2 0 1 0 0-4 2 2 0 1 0 0 4M5 7v10m0 4a2 2 0 1 0 0-4 2 2 0 1 0 0 4M5 16c0-6 13 0 13-9m0 0a2 2 0 1 0 0-4 2 2 0 1 0 0 4',
  terminal:'m4 5 7 7-7 7m9 0h8',external:'M6 18 18 6M7 6h11v11',list:'M4 6h16M4 12h16M4 18h16',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',
  expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',run:'M6 4v16l13-8Z',stop:'M5 5h14v14H5z',
  trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  left:'M21 12H3l7-7M3 12l7 7',right:'M3 12h18l-7-7m7 7-7 7',x:'m5 5 14 14M5 19 19 5',
  down:'m6 9 6 6 6-6',check:'m5 12 5 5 9-10',clock:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',
  bulb:'M9 17c0-5-4-4-4-9a7 7 0 0 1 14 0c0 5-4 4-4 9ZM10 21h4',
  target:'M12 2a10 10 0 1 0 .01 0M12 6a6 6 0 1 0 .01 0M12 11a1 1 0 1 0 .01 0',
  bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',chart:'M4 20V10m7 10V4m7 16v-7',
  box:'m12 2 10 5v10l-10 5-10-5V7Zm0 20V12L2 7m10 5 10-5',
  video:'M3 5h18v14H3zM10 9v6l5-3Z',flag:'M5 22V3q4-2 8 0t7 0v11q-3 2-7 0t-8 0'
};
function icon(name,size=18) {
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(['run','stop'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
}
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));

// Draw the trail at a low native resolution so the landscape stays pixel sharp.
function landscape(){
  const ctx=$('sky').getContext('2d');
  let seed=81;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  function rect(color,x,y,w,h){ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
  const grad=ctx.createLinearGradient(0,0,0,66);
  ['#282646','#514374','#a56688','#ff967b','#ffc58d'].forEach((c,i)=>grad.addColorStop(i/4,c));
  rect(grad,0,0,400,76);
  for(let i=0;i<85;i++){
    let x=random()*400,y=random()*37;
    rect('#fff1d3aa',x,y,1,1);
    if(i%11===0){rect('#ffeaca',x-1,y,3,1);rect('#ffeaca',x,y-1,1,3)}
  }
  for(let i=0;i<45;i++)rect('#ffb1a258',140+random()*260,28+random()*20,Math.floor(random()*22)+3,1);
  for(let i=-13;i<=13;i++){
    let w=Math.round(Math.sqrt(174-i*i));
    rect(i<0?'#ffe0a2':'#ffce8a',292-w,39+i,2*w,1);
  }
  function ridge(points,color,highlight){
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1], [end,h]=points[i];
      for(let j=x;j<end;j++){
        let top=Math.round(y+(h-y)*(j-x)/(end-x)+random()*1.5);
        rect(color,j,top,1,76-top);
        if(highlight && h<y)rect(highlight,j,top,1,Math.round(random()*3)+1);
      }
    }
  }
  ridge([[0,42],[175,51],[218,36],[242,49],[268,33],[284,49],[308,41],[323,46],[357,21],[393,37],[400,31]],'#765078','#d38386');
  ridge([[0,57],[205,59],[237,42],[255,49],[269,45],[299,56],[335,34],[352,39],[400,21]],'#493962','#8e5675');
  ridge([[0,70],[186,65],[217,51],[236,54],[268,63],[284,65],[314,56],[338,45],[350,45],[365,51],[400,41]],'#2e2949');
  const pine=(x,y,h,c)=>{
    rect(c,x,y-h,1,h);
    for(let j=2;j<h-1;j++){
      let w=Math.floor((j%5+j)*.19);
      rect(c,x-w,y-h+j,2*w+1,1);
    }
  };
  for(let i=0;i<60;i++)pine(175+random()*235,74,6+Math.floor(random()*13),'#28243f');
  ridge([[0,67],[202,60],[222,62],[260,76],[290,79],[319,64],[341,59],[355,59],[365,62],[400,49]],'#19192e');
  for(const [x,y,h] of [[207,65,26],[221,66,19],[236,72,14],[374,62,22],[383,60,29],[394,59,39],[324,65,13]])pine(x,y,h,'#19192e');
  rect('#151728',348,35,1,25);
  for(let x=0;x<14;x++)rect('#ff795e',349+x,35+Math.floor(x*.28),1,9-Math.floor(x*.56));
  rect('#ffb077',349,35,5,1);
  rect('#ff9b72',345,59,8,1);
}
if ($('sky')) landscape();

const escapeHTML = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const prose=s=>escapeHTML(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const pad=n=>String(n).padStart(2,'0');
