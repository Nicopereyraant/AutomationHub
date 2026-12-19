// Runs in a disposable worker. Each execution has a fresh in-memory database.
function sqlWorker(){
  const cdn='https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/';
  importScripts(cdn+'sql-wasm.js');
  initSqlJs({locateFile:file=>cdn+file}).then(SQL=>{
    function evaluate(setup,code,lesson){
      const db=new SQL.Database();
      let output={columns:[],rows:[]}, transaction=false, confirmed=false;
      try{
        db.run(setup);
        if(!lesson.write && lesson.solution)db.run('PRAGMA query_only=ON');
        let statements=0;
        for(const stmt of db.iterateStatements(code)){
          if(++statements>60)throw Error('Usá como máximo 60 sentencias por ejecución.');
          const columns=stmt.getColumnNames(), rows=[];
          if(columns.length>40)throw Error('Seleccioná como máximo 40 columnas.');
          const keyword=stmt.getNormalizedSQL().trim().split(/[\s;]/)[0].toUpperCase();
          if(keyword==='BEGIN')transaction=true;
          if(transaction && ['COMMIT','END'].includes(keyword))confirmed=true;
          if(['ROLLBACK','END','COMMIT'].includes(keyword))transaction=false;
          while(stmt.step()){
            if(rows.length===200)throw Error('El resultado supera las 200 filas. Acotá la consulta con LIMIT.');
            const row=stmt.get();
            if(row.some(v=>v!=null && (typeof v==='object'||v.length>2000)))throw Error('Devolvé textos breves o números para visualizar el resultado.');
            rows.push(row);
          }
          if(columns.length)output={columns,rows};
        }
        if(!statements)throw Error('Escribí una consulta para empezar.');
        if(lesson.write){
          if(lesson.transaction&&!confirmed)throw Error('Abrí una transacción con BEGIN y confirmala con COMMIT.');
          db.run('BEGIN; ROLLBACK;');
          const data=db.exec('SELECT * FROM productos ORDER BY id; SELECT * FROM clientes ORDER BY id; SELECT * FROM ventas ORDER BY id;');
          const [products]=data;
          output={columns:products?.columns||[],rows:products?.values||[],snapshot:JSON.stringify(data)};
        }
        return output;
      }finally{db.close()}
    }
    function compare(a,b,l){
      if(l.write)return a.snapshot===b.snapshot?'':'Revisá qué registros cambiaste y si conservaste el resto de la base.';
      if(a.columns.length!==b.columns.length)return 'Se esperan '+b.columns.length+' columnas. Obtuviste '+a.columns.length+'.';
      if(l.aliases&&a.columns.some((x,i)=>x.toLowerCase()!==b.columns[i]))return 'Revisá los alias y el orden de las columnas.';
      if(a.rows.length!==b.rows.length)return 'Se esperan '+b.rows.length+' filas. Obtuviste '+a.rows.length+'.';
      const equal=(x,y)=>x.every((v,i)=>v===y[i]||(typeof v==='number'&&typeof y[i]==='number'&&Math.abs(v-y[i])<1e-7));
      const remaining=b.rows.slice();
      for(const row of a.rows){
        const i=remaining.findIndex(other=>equal(row,other));
        if(i<0)return 'Revisá los valores y el orden de las columnas.';
        remaining.splice(i,1);
      }
      if(l.ordered && a.rows.some((row,i)=>!equal(row,b.rows[i])))return 'Los valores coinciden. Revisá el orden de las filas y los empates.';
      return '';
    }
    self.onmessage=({data:{code,seed,variation,lesson}})=>{
      try{
        const result=evaluate(seed,code,lesson);
        if(lesson.solution){
          result.feedback=compare(result,evaluate(seed,lesson.solution,lesson),lesson);
          if(!result.feedback){
            try{
              const extra=seed+variation;
              if(compare(evaluate(extra,code,lesson),evaluate(extra,lesson.solution,lesson),lesson)){
                result.feedback='Con otros datos el resultado cambia. Revisá los filtros, límites y empates.';
              }
            }catch{result.feedback='La consulta falla al cambiar los datos. Revisá las condiciones.'}
          }
          result.ok=!result.feedback;
        }
        delete result.snapshot;
        self.postMessage({result});
      }catch(e){
        self.postMessage({result:{error:e.message}});
      }
    };
    self.postMessage({ready:true});
  }).catch(()=>self.postMessage({failed:true}));
}
