(function () {
  'use strict';
  const E=window.SnakeEngine;
  const $=id=>document.getElementById(id);
  const canvas=$('board'), ctx=canvas.getContext('2d');
  const difficulty=$('difficulty'), start=$('start'), pause=$('pause'), restart=$('restart');
  const speeds={easy:6,normal:9,hard:13};
  const prefix='professional-portfolio:snake:best:v1:';
  const memoryBest={easy:0,normal:0,hard:0};
  function loadBest(mode){try{const n=Number(localStorage.getItem(prefix+mode));if(Number.isSafeInteger(n)&&n>=0&&n<=3970)memoryBest[mode]=Math.max(memoryBest[mode],n);}catch{}return memoryBest[mode];}
  function saveBest(){const mode=difficulty.value;if(state.score>loadBest(mode)){memoryBest[mode]=state.score;try{localStorage.setItem(prefix+mode,String(state.score));}catch{}}}
  let state=E.create(), phase='ready', timer=null;
  const cell=canvas.width/E.SIZE;
  function draw(){
    ctx.fillStyle='#0b150e';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#17281b';
    for(let y=0;y<E.SIZE;y++)for(let x=0;x<E.SIZE;x++)ctx.fillRect(x*cell+1,y*cell+1,cell-2,cell-2);
    if(state.food){const {x,y}=state.food;ctx.fillStyle='#ffb26e';ctx.beginPath();ctx.arc((x+.5)*cell,(y+.5)*cell,cell*.28,0,Math.PI*2);ctx.fill();}
    state.snake.forEach((p,i)=>{ctx.fillStyle=i===0?'#d9ff9d':'#83be55';ctx.fillRect(p.x*cell+2,p.y*cell+2,cell-4,cell-4);});
    const h=state.snake[0],cx=(h.x+.5)*cell,cy=(h.y+.5)*cell;ctx.fillStyle='#253719';
    if(state.direction==='left'||state.direction==='right'){const dx=state.direction==='left'?-5:5;ctx.fillRect(cx+dx-1,cy-5,3,3);ctx.fillRect(cx+dx-1,cy+2,3,3);}else{const dy=state.direction==='up'?-5:5;ctx.fillRect(cx-5,cy+dy-1,3,3);ctx.fillRect(cx+2,cy+dy-1,3,3);}
  }
  function updateScore(){ $('score').textContent=String(state.score).padStart(3,'0');$('best').textContent=String(loadBest(difficulty.value)).padStart(3,'0');$('length').textContent=String(state.snake.length).padStart(2,'0'); }
  function stop(){if(timer!==null){clearInterval(timer);timer=null;}}
  function ui(){
    const labels={ready:['READY TO PLAY','Go for a high score.','Collect the glowing food and stay inside the grid.','Ready'],running:['','','','Playing'],paused:['TAKE A BREAK','Paused','Resume whenever you are ready.','Paused'],lost:['ROUND OVER','Game over.','Final score: '+state.score+'. Start a new round to try again.','Game over'],won:['GRID COMPLETE','You win!','You filled the whole board. Final score: '+state.score+'.','You win']};
    const l=labels[phase];$('overlay').hidden=phase==='running';$('overlay-kicker').textContent=l[0];$('overlay-title').textContent=l[1];$('overlay-text').textContent=l[2];$('status').textContent=l[3];
    start.disabled=phase==='running';start.textContent=phase==='paused'?'Resume game':phase==='lost'||phase==='won'?'Play again':'Start game';pause.disabled=phase!=='running';difficulty.disabled=phase==='running'||phase==='paused';
    updateScore();draw();
  }
  function tick(){if(phase!=='running')return;state=E.step(state);saveBest();if(state.outcome){stop();phase=state.outcome;ui();start.focus();}else{updateScore();draw();}}
  function run(){if(phase==='running')return;if(phase==='lost'||phase==='won')state=E.create();phase='running';stop();timer=setInterval(tick,1000/speeds[difficulty.value]);ui();pause.focus();}
  function halt(moveFocus=true){if(phase!=='running')return;stop();phase='paused';ui();if(moveFocus)start.focus();}
  function reset(){stop();state=E.create();phase='ready';ui();}
  function direction(dir){if(phase==='running')state=E.turn(state,dir);}
  start.addEventListener('click',run);pause.addEventListener('click',()=>halt());restart.addEventListener('click',reset);difficulty.addEventListener('change',reset);
  document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>direction(b.dataset.dir)));
  const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
  document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('select,input,textarea,[contenteditable]'))return;const key=e.key.length===1?e.key.toLowerCase():e.key;if(Object.hasOwn(keys,key)&&phase==='running'){e.preventDefault();direction(keys[key]);}else if(key===' '&&!e.repeat&&!e.target.closest('button,a')){e.preventDefault();if(phase==='running')halt();else run();}});
  let pointer=null;
  canvas.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;pointer={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointerup',e=>{if(!pointer||pointer.id!==e.pointerId)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;direction(Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up');});
  canvas.addEventListener('pointercancel',()=>{pointer=null;});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)halt(false);});
  ui();
})();
