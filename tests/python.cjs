const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
  try {
    const p = await browser.newPage({viewport:{width:1440,height:960}});
    const errors=[];
    p.on('pageerror', e=>errors.push(e.message));
    const cdn='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
    if(!process.env.TEST_CDN){
      // Mirror the exact browser runtime locally for repeatable offline tests.
      const root=path.dirname(require.resolve('pyodide'));
      await p.route(cdn+'**', route=>{
        const file=path.basename(route.request().url());
        return route.fulfill({path:path.join(root,file),headers:{'Access-Control-Allow-Origin':'*'}});
      });
    }
    const url=pathToFileURL(path.resolve(__dirname,'../python-lab.html')).href;
    await p.goto(url);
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
    await snap('desktop');
    await p.click('[data-review="0"]');
    await p.click('[data-choice="0"]');
    assert.match(await p.textContent('#explain'),/Revisá/);
    await p.click('[data-choice="1"]');
    assert.match(await p.textContent('#explain'),/Correcto/);
    await p.keyboard.press('Escape');
    await click('tip');
    assert(await p.isVisible('#hint'));
    await click('try');
    await p.waitForFunction(()=>!busy,null,{timeout:100000});
    assert.equal(await p.textContent('#output'),'¡Hola, mundo!',await status());
    await click('return');
    await solve('print("Hola")');
    assert.match(await status(),/Revisá/);
    await solve('print(no_existe)');
    assert.match(await status(),/NameError.*línea 1/);
    await solve('print("¡Hola, Python!")');
    assert.match(await status(),/resuelto/);
    await p.reload();
    assert.equal(await p.inputValue('#code'),'print("¡Hola, Python!")');
    assert.match(await p.textContent('#progress'),/1 de 24/);
    await click('reset'); await click('confirm');
    assert.match(await p.inputValue('#code'),/mundo/);
    await click('expand');await p.keyboard.press('Escape');
    assert.equal(await p.locator('body.big').count(),0);
    await click('play');await p.fill('#code','while True: pass');
    await click('run');await p.waitForFunction(()=>ready);
    await click('run');assert.match(await status(),/detenida/);
    await click('learn');
    const items=await p.evaluate(()=>all);
    assert.equal(items.length,51);
    assert.equal(new Set(items.map(l=>l.id)).size,51);
    assert.equal(items.filter(l=>l.challenge).length,15);
    for(const l of items){
      await p.evaluate(id=>show(find(id)),l.id);
      if(l.challenge){
        await p.click('[data-review="'+(l.module-1)+'"]');
        await p.click('[data-choice="0"]');
        assert.ok(await p.textContent('#explain'));
        await p.keyboard.press('Escape');
      }
      await solve(l.start);
      assert.equal(await p.locator('#message.good').count(),0,l.id);
      await click('try');
      await p.waitForFunction(()=>!busy);
      assert.equal(await status(),'',l.id+' example '+await status());
      assert.ok(await p.textContent('#output'),l.id);
      await click('return');
      await solve(l.solution);
      assert.equal(await p.locator('#message.good').count(),1,l.id+' '+await status());
      if(await p.isVisible('dialog')){
        if(l.id==='base12'){
          await p.click('[data-track="auto"]');
          assert.match(await p.textContent('h1'),/Nombres/);
        }else await p.keyboard.press('Escape');
      }
    }
    assert.equal(await p.evaluate(()=>state.done.length),51);
    for(const width of [1440,1024,768,375,320]){
      await p.setViewportSize({width,height:850});
      for(const l of items){
        await p.evaluate(id=>show(find(id)),l.id);
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+' '+l.id);
      }
      if(width===375)await snap('phone');
    }
    await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}}));
    await p.reload();
    await p.fill('#code','print(1)');
    assert.match(await p.textContent('#storage'),/Solo en esta sesión/);
    assert.deepEqual(errors,[]);
    console.log('PASS: 51 examples, starter programs and solutions, progression, drafts, errors, cancellation, 5 widths.');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
