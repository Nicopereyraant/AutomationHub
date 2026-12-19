const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
  try {
    const p = await browser.newPage({viewport:{width:1440,height:960}});
    const errors=[];
    p.on('pageerror', e=>errors.push(e.message));
    const cdn='https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/';
    if(!process.env.TEST_CDN){
      // Mirror the exact browser runtime locally for repeatable offline tests.
      const root=path.dirname(require.resolve('sql.js'));
      await p.route(cdn+'**', route=>{
        const file=path.basename(route.request().url());
        return route.fulfill({path:path.join(root,file),headers:{'Access-Control-Allow-Origin':'*'}});
      });
    }
    const url=pathToFileURL(path.resolve(__dirname,'../sql-lab.html')).href;
    await p.goto(process.env.SQL_URL||url);
    await p.waitForSelector('#code');
    const click=id=>p.click('#'+id);
    const solve=async code=>{
      await p.fill('#code',code);
      await click('run');
      await p.waitForFunction(()=>!busy,null,{timeout:100000});
    };
    const status=()=>p.textContent('#message');
    const snap=async name=>{
      if(process.env.SNAP)await p.screenshot({path:name+'.png',fullPage:true});
    };
    assert.equal(await p.evaluate(()=>all.length),48);
    assert.equal(await p.evaluate(()=>new Set(all.map(l=>l.id)).size),48);
    await snap('sqlscreen');
    await click('schema');
    assert.equal(await p.locator('.schema').count(),3);
    await p.keyboard.press('Escape');
    await click('tip');
    assert(await p.isVisible('#hint'));
    await click('solution');
    assert.match(await p.textContent('#modal'),/SELECT nombre, ciudad/);
    await p.keyboard.press('Escape');
    await solve('SELECT inexistente FROM clientes');
    assert.match(await status(),/Ver tablas/);
    await solve('SELECT nombre, ciudad FROM clientes ORDER BY id DESC');
    assert(await p.isVisible('#message.good'),await status());
    await snap('sqlresult');
    await p.reload();
    assert.match(await p.inputValue('#code'),/id DESC/);
    assert.match(await p.textContent('#progress'),/1 de 16/);
    await click('next');
    await click('try');
    await p.waitForFunction(()=>!busy);
    assert(await p.isVisible('#output table'));
    await click('return');
    await click('routes');
    assert.equal(await p.locator('.path').count(),3);
    await p.click('[data-track="intermedio"]');
    assert.match(await p.textContent('h1'),/compra/);
    await click('play');
    await solve('DELETE FROM ventas; SELECT COUNT(*) FROM ventas;');
    assert.equal(await p.textContent('#output td'),'0');
    await solve('SELECT COUNT(*) FROM ventas;');
    assert.equal(await p.textContent('#output td'),'20');
    await solve("SELECT '<img src=x>'");
    assert.equal(await p.locator('#output img').count(),0);
    await solve('WITH RECURSIVE t(n) AS (VALUES(1) UNION ALL SELECT n+1 FROM t) SELECT * FROM t');
    assert.match(await status(),/200 filas/);
    await p.fill('#code','WITH RECURSIVE t(n) AS (VALUES(1) UNION ALL SELECT n+1 FROM t) SELECT SUM(n) FROM t');
    await click('run');
    await click('run');
    assert.match(await status(),/detenida/);
    await click('return');
    await p.evaluate(()=>show(find('baja')));
    await solve('DELETE FROM productos WHERE id=8');
    assert.match(await status(),/otros datos/);
    await p.evaluate(()=>show(find('top')));
    await solve('SELECT nombre, precio FROM productos ORDER BY precio DESC, nombre DESC LIMIT 3');
    assert(await p.isVisible('#message.bad'));
    const issues=await p.evaluate(async()=>{
      const issues=[];
      async function execute(sql){
        editor.value=sql;
        change();run();
        while(busy)await new Promise(ok=>setTimeout(ok,10));
      }
      for(const l of all){
        show(l);
        const check=(ok,msg)=>{if(!ok)issues.push([l.id,msg,$('message').textContent])};
        check(document.querySelector('.video').href.includes('youtube.com/watch'),'video');
        await execute(l.start);
        check($('message').className==='bad','starter');
        show(free);
        await execute(l.example);
        check($('message').className!=='bad','example');
        show(l);
        await execute(l.solution);
        check($('message').className==='good'&&done(l)&&$('output').querySelector('tbody tr'),'solution');
        if(l.id==='directorio'){
          const rows=Array.from(document.querySelectorAll('#output tbody tr'),tr=>Array.from(tr.cells,td=>td.textContent));
          check(JSON.stringify(rows)===JSON.stringify([
            ['2025-01','3','480','NULL'],['2025-02','4','530','10.42'],['2025-03','4','730','37.74']
          ]),'monthly report '+JSON.stringify(rows));
        }
        if(modal.open)modal.close();
        if(l.challenge){
          review(l);
          const correct=reviews[l.track][l.module-1][2];
          document.querySelector('[data-choice="'+correct+'"]').click();
          check($('explain').textContent.includes('Correcto'),'review');
          modal.close();
        }
      }
      return issues;
    });
    assert.deepEqual(issues,[]);
    await p.reload();
    assert.equal(await p.evaluate(()=>state.done.length),48);
    for(const width of [320,375,768,1024,1440]){
      await p.setViewportSize({width,height:860});
      const failed=await p.evaluate(()=>all.filter(l=>{
        show(l);
        return document.documentElement.scrollWidth>innerWidth;
      }).map(l=>l.id));
      assert.deepEqual(failed,[],width+'px');
      await click('schema');
      assert(await p.evaluate(()=>modal.scrollWidth<=modal.clientWidth+1),width+'px schema');
      await p.keyboard.press('Escape');
      if(width===375)await snap('sqlphone');
    }
    assert.deepEqual(errors,[]);
    console.log('PASS: 48 SQL exercises, examples, starters, 12 reviews, progress, data isolation, alternate data, cancellation and 5 widths.');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
