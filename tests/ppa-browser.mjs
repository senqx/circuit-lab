import {connectBrowser} from './cdp.mjs';
const b=await connectBrowser(process.argv[3]);const {send,js,wait,assert,click}=b;
try{
 await send('Emulation.setDeviceMetricsOverride',{width:1512,height:982,deviceScaleFactor:1,mobile:false});
 await send('Page.enable');await send('Network.enable');await send('Network.setCacheDisabled',{cacheDisabled:true});
 await send('Storage.clearDataForOrigin',{origin:new URL(process.argv[2]).origin,storageTypes:'service_workers,cache_storage'});
 const fixture={version:2,level:5,inputs:[0,0],circuit:{nodes:[
  {id:1,kind:'INPUT',width:1,x:0,y:0},{id:2,kind:'INPUT',width:1,x:0,y:180},
  {id:100,kind:'NAND',width:1,x:200,y:0},{id:101,kind:'NAND',width:1,x:360,y:0},
  {id:102,kind:'NAND',width:1,x:520,y:0},{id:103,kind:'NAND',width:1,x:680,y:0},
  {id:50,kind:'OUTPUT',width:1,x:840,y:0}],wires:[
  {from:1,output:0,to:100,input:0},{from:2,output:0,to:100,input:1},
  {from:100,output:0,to:101,input:0},{from:100,output:0,to:101,input:1},
  {from:101,output:0,to:102,input:0},{from:101,output:0,to:102,input:1},
  {from:102,output:0,to:103,input:0},{from:102,output:0,to:103,input:1},
  {from:103,output:0,to:50,input:0}]}};
 const legacy={completed:{
  '5':{parts:4,stars:{areaStar:true,depthStar:true,powerStar:true}},
  '4':{parts:1,stars:{areaStar:true,depthStar:false,powerStar:false}},
  '9':{parts:1,stars:{areaStar:false,depthStar:true,powerStar:false}},
  '8':{parts:1,stars:{areaStar:false,depthStar:false,powerStar:true}}
 }};
 const setup=await send('Page.addScriptToEvaluateOnNewDocument',{source:`localStorage.removeItem('signal-garden-v2:ppa-introduced');localStorage.setItem('signal-garden-v2:welcome','true');localStorage.setItem('signal-garden-v2:last','5');localStorage.setItem('signal-garden-v2:circuit:5',${JSON.stringify(JSON.stringify(fixture))});localStorage.setItem('signal-garden-v2:progress',${JSON.stringify(JSON.stringify(legacy))});`});
 await send('Page.navigate',{url:process.argv[2]});await wait("document.body && !document.body.classList.contains('app-opening') && !!document.querySelector('[data-node=\"103\"]')");
 await wait("!!document.querySelector('#start-ppa')");
 await assert("document.querySelector('#modal-content').textContent.includes('Correctness') && document.querySelector('#modal-content').textContent.includes('NAND count') && document.querySelector('#modal-content').textContent.includes('Circuit depth')",'Introduction explains the new three-star system');
 await click('#start-ppa');
 await click('#check-button');await wait("document.querySelector('#modal').open && !!document.querySelector('#stay-button')");
 await assert("document.querySelector('#modal-content').textContent.includes('3/3 ★')",'Previously earned three-star completion remains three stars on a less optimized revisit');
 await assert("document.querySelector('#modal-content').textContent.includes('this circuit: 4')",'Revisited circuit is evaluated using the new NAND-count target');
 await assert("document.querySelectorAll('.completion-stars>span.earned').length===3 && document.querySelectorAll('.completion-stars svg').length===3",'Completion heading shows three retained reward stars');
 await assert("!document.querySelector('#modal-content').textContent.includes('Power')",'The retired switching/power target is absent from the challenge UI');
 await wait("(()=>{const p=JSON.parse(localStorage.getItem('signal-garden-v2:progress'));return p.completed['5'].stars.areaStar&&p.completed['5'].stars.depthStar&&!('powerStar' in p.completed['5'].stars)})()",'Legacy optimization progress is migrated without retaining the retired power flag');
 await click('#stay-button');await click('#journey-nav');
 await assert("document.querySelector('[data-level=\"5\"]').classList.contains('mastered') && document.querySelector('[data-level=\"5\"] .journey-stars').textContent.trim()==='3/3'",'Journey preserves old three-star mastery');
 await assert("document.querySelector('[data-level=\"4\"] .journey-stars').textContent.trim()==='2/3' && document.querySelector('[data-level=\"9\"] .journey-stars').textContent.trim()==='2/3'",'Legacy area-only and depth-only progress each map to two stars');
 await assert("document.querySelector('[data-level=\"8\"] .journey-stars').textContent.trim()==='1/3'",'A legacy power-only completion maps to the new correctness star');
 const notCircuit={version:2,level:4,inputs:[0],circuit:{nodes:[
  {id:1,kind:'INPUT',width:1,x:0,y:0},{id:100,kind:'NAND',width:1,x:200,y:0},
  {id:50,kind:'OUTPUT',width:1,x:400,y:0}],wires:[
  {from:1,output:0,to:100,input:0},{from:1,output:0,to:100,input:1},{from:100,output:0,to:50,input:0}]}};
 await js(`localStorage.setItem('signal-garden-v2:circuit:4',${JSON.stringify(JSON.stringify(notCircuit))})`);
 await click('[data-level="4"]');await click('#check-button');await wait("document.querySelector('#modal').open && !!document.querySelector('#stay-button')");
 await assert("document.querySelector('#modal-content').textContent.includes('3/3 ★')",'Revisiting a partially optimized old level can earn the missing depth star under the new rule');
 await wait("(()=>{const p=JSON.parse(localStorage.getItem('signal-garden-v2:progress'));return p.completed['4'].stars.areaStar&&p.completed['4'].stars.depthStar})()",'Revisiting merges newly earned optimization stars without losing old ones');
 await click('#stay-button');await click('#journey-nav');
 const orCircuit={version:2,level:7,inputs:[0,0],circuit:{nodes:[
  {id:1,kind:'INPUT',width:1,x:0,y:0},{id:2,kind:'INPUT',width:1,x:0,y:180},
  {id:100,kind:'NAND',width:1,x:200,y:0},{id:101,kind:'NAND',width:1,x:360,y:0},
  {id:102,kind:'NAND',width:1,x:520,y:0},{id:103,kind:'NAND',width:1,x:680,y:0},
  {id:104,kind:'NAND',width:1,x:840,y:0},{id:50,kind:'OUTPUT',width:1,x:1000,y:0}],wires:[
  {from:1,output:0,to:100,input:0},{from:1,output:0,to:100,input:1},
  {from:2,output:0,to:101,input:0},{from:2,output:0,to:101,input:1},
  {from:100,output:0,to:102,input:0},{from:101,output:0,to:102,input:1},
  {from:102,output:0,to:103,input:0},{from:102,output:0,to:103,input:1},
  {from:103,output:0,to:104,input:0},{from:103,output:0,to:104,input:1},
  {from:104,output:0,to:50,input:0}]}};
 await js(`localStorage.setItem('signal-garden-v2:circuit:7',${JSON.stringify(JSON.stringify(orCircuit))})`);
 await click('[data-level="7"]');await click('#check-button');await wait("document.querySelector('#modal').open && !!document.querySelector('#stay-button')");
 await assert("document.querySelector('#modal-content').textContent.includes('1/3 ★')",'A new level earns its correctness star even when neither optimization target is met');
 await wait("(()=>{const p=JSON.parse(localStorage.getItem('signal-garden-v2:progress'));return p.completed['7']&&!p.completed['7'].stars.areaStar&&!p.completed['7'].stars.depthStar})()",'New completion persists without a redundant correctness flag');
 await click('#stay-button');await click('#journey-nav');
 await assert("document.querySelector('[data-level=\"7\"] .journey-stars').textContent.trim()==='1/3'",'Revisiting a newly completed level retains its correctness star');
 const first={version:2,level:1,inputs:[0],circuit:{nodes:[{id:1,kind:'INPUT',width:1,x:0,y:0},{id:50,kind:'OUTPUT',width:1,x:200,y:0}],wires:[{from:1,output:0,to:50,input:0}]}};
 await js(`localStorage.setItem('signal-garden-v2:circuit:1',${JSON.stringify(JSON.stringify(first))})`);
 await click('[data-level="1"]');
 await assert("!document.querySelector('#start-ppa')",'Optimization introduction is shown only once');
 await click('#check-button');await wait("document.querySelector('#modal').open && !!document.querySelector('#stay-button')");
 await assert("!document.querySelector('.completion-icon') && !document.querySelector('.completion-stars')",'Introductory completion omits redundant optimization stars');
 await click('#stay-button');await click('#journey-nav');
 await assert("document.querySelector('[data-level=\"1\"]').classList.contains('mastered')",'Introductory lesson is gold in the learning path');
 await send('Page.removeScriptToEvaluateOnNewDocument',{identifier:setup.identifier});
}finally{b.close();}
