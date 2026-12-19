const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

(async()=>{
  const root=path.join(__dirname,'..');
  const server=http.createServer((req,res)=>{
    const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
    const type={'.css':'text/css','.js':'text/javascript','.html':'text/html'}[path.extname(name)];
    if(!type || !/^[a-z0-9/-]+\.(js|css|html)$/.test(name) || !fs.existsSync(path.join(root,name))){
      res.writeHead(404);return res.end();
    }
    res.writeHead(200,{'Content-Type':type+'; charset=utf-8'});
    res.end(fs.readFileSync(path.join(root,name)));
  });
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
  let browser;
  try{
    const url='http://127.0.0.1:'+server.address().port+'/';
    browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
    const p=await browser.newPage({viewport:{width:1440,height:990}});
    p.setDefaultTimeout(5000);
    const errors=[];
    p.on('pageerror',err=>{console.log(err.message);errors.push(err.message)});
    await p.route('https://fonts.googleapis.com/**',r=>r.abort());
    const snap=async name=>{if(process.env.SNAP)await p.screenshot({path:name+'.png',fullPage:true})};
    await p.goto(url);
    await snap('hub');
    const logo=await p.locator('.brand').innerHTML();
    await p.click('.n8n');
    await p.waitForSelector('#value');
    await snap('course');
    const items=await p.evaluate(()=>steps.map(({id,nodes,answer,module,unit})=>({id,nodes,answer,module,unit})));
    assert.equal(items.length,24);
    assert.equal(new Set(items.map(i=>i.id)).size,24);
    for(const [i,s] of items.entries()){
      assert(await p.isVisible('[data-step="'+s.id+'"][aria-current]'));
      assert.equal(await p.locator('.video').count(),2);
      assert.match(await p.locator('.resources small').last().textContent(),/inglés.*Español/);
      await p.click('#tip');
      assert(await p.isVisible('#hint'));
      await p.click('#solution');
      assert((await p.textContent('#modal')).includes(s.answer));
      await p.keyboard.press('Escape');
      await p.click('[data-node="'+s.nodes[1]+'"]');
      await p.click('#exercise button.primary');
      assert(await p.isVisible('#message.bad'));
      await p.click('[data-node="'+s.nodes[0]+'"]');
      const select=await p.isVisible('select#value');
      if(select)await p.selectOption('#value',s.answer);
      else await p.fill('#value',s.answer);
      await p.click('#exercise button.primary');
      assert(await p.isVisible('#message.good'),s.id+' '+await p.textContent('#message'));
      assert(await p.textContent('#output'));
      if(i%3===2){
        await p.click('#template');
        const download=await p.getAttribute('a[download]','href');
        const wf=JSON.parse(decodeURIComponent(download.split(',')[1]));
        assert(!wf.active);
        assert.deepEqual(wf.nodes.map(n=>n.type),['n8n-nodes-base.manualTrigger','n8n-nodes-base.code','n8n-nodes-base.stickyNote']);
        const data=JSON.parse(wf.nodes[1].parameters.jsCode.slice(7,-1));
        assert.deepEqual(data,await p.evaluate(()=>item.rows.map(json=>({json}))));
        assert.equal(wf.connections['Manual Trigger'].main[0][0].node,'Datos de prueba');
        await p.keyboard.press('Escape');
        await p.click('#follow button:first-child');
        await p.click('[data-q="'+s.unit[5][2]+'"]');
        assert.match(await p.textContent('#explain'),/Correcto/);
        await p.keyboard.press('Escape');
      }
      if(i<23)await p.click('#next');
    }
    await p.reload();
    assert.match(await p.textContent('#progress'),/24 de 24/);
    assert.equal(await p.inputValue('#value'),'300');
    await p.click('#next');
    assert.equal(await p.locator('.path').count(),9);
    await p.keyboard.press('Escape');
    await p.click('.brand');
    await p.waitForSelector('.courses');
    assert.equal(await p.locator('.course').count(),3);
    assert.equal(await p.locator('.course .preview,.course .track,.course .cta,.course pre').count(),0);
    assert.deepEqual(await p.locator('.course h2').allTextContents(),['Python','n8n','SQL']);
    assert.deepEqual(await p.locator('.course .meta').allTextContents(),['15 módulos•51 ejercicios','8 módulos•24 ejercicios','12 módulos•48 ejercicios']);
    await p.click('.sql');
    assert.match(await p.textContent('h1'),/Tu primera consulta/);
    await p.click('.brand');
    await p.click('.python');
    assert.match(await p.textContent('h1'),/Tu primer programa/);
    await p.click('.hub-links a[href="./n8n-lab.html"]');
    assert.match(await p.textContent('h1'),/Retomar/);
    assert.match(await p.textContent('#progress'),/24 de 24/);
    await p.click('.brand');
    await p.fill('input[name=q]','Webhook');
    await p.keyboard.press('Enter');
    await p.waitForSelector('#searchInput');
    assert.equal(await p.inputValue('#searchInput'),'Webhook');
    assert(await p.locator('.card-open').count()<53);
    await p.goto(url+'n8n-cheatsheet.html?case=ventas');
    await p.waitForURL('**/n8n-practica.html?case=ventas#examples');
    assert(await p.isVisible('[data-example="ventas"][aria-pressed=true]'));
    await p.goto(url+'n8n-cheatsheet.html?level=mid');
    await p.waitForURL('**/n8n-practica.html?level=mid#quiz');
    assert.equal(await p.evaluate(()=>quizLevel.id),'mid');
    for(const name of new Set(items.map(s=>s.nodes[0]))){
      await p.goto(url+'n8n-cheatsheet.html?node='+encodeURIComponent(name));
      assert.equal(await p.textContent('#modalName'),name);
      assert(await p.isVisible('dialog[open]'));
    }
    for(const id of new Set(items.map(s=>s.unit[2]))){
      await p.goto(url+'n8n-practica.html?case='+id);
      assert(await p.isVisible('[data-example="'+id+'"][aria-pressed=true]'),id);
    }
    for(const level of ['low','mid','high']){
      await p.goto(url+'n8n-practica.html?level='+level);
      assert.equal(await p.evaluate(()=>quizLevel.id),level);
    }
    for(const width of [320,375,768,1024,1440]){
      await p.setViewportSize({width,height:890});
      for(const page of ['','python-lab.html','n8n-cheatsheet.html','n8n-practica.html','n8n-lab.html','sql-lab.html']){
        await p.goto(url+page);
        assert.equal(await p.locator('.brand').innerHTML(),logo);
        assert.deepEqual(await p.locator('.hub-links a').allTextContents(),['Inicio','Python','n8n','SQL','Cheatsheet']);
        assert.equal(await p.locator('.hub-links [aria-current]').count(),1);
        if(process.env.SNAP && (width===1440||width===375)){
          await p.screenshot({path:(page||'index')+width+'.png'});
        }
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page+' '+width);
        if(page==='n8n-lab.html'){
          await p.click(width<=1024?'#toggle':'#cases');
          if(width>1024)await p.keyboard.press('Escape');
          if(width===375)await p.click('#toggle');
          if(width===375)await snap('nmob');
          const failed=await p.evaluate(()=>steps.filter(s=>{
            show(s);return document.documentElement.scrollWidth>innerWidth;
          }).map(s=>s.id));
          assert.deepEqual(failed,[],String(width)+'px');
        }
      }
    }
    assert.deepEqual(errors,[]);
    console.log('PASS: course switch, 24 n8n simulations, 8 module reviews, saved progress, cheatsheet links, cases, search, 5 widths.');
  }finally{
    if(browser)await browser.close();
    server.close();
  }
})().catch(e=>{console.error(e);process.exitCode=1});
