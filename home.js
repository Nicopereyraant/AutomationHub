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
