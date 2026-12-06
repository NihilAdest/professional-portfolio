/* Pure game rules, shared by the browser and Node tests. */
(function (root) {
  'use strict';
  const SIZE = 20;
  const DIRECTIONS = Object.freeze({up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}});
  const same = (a,b) => a.x===b.x && a.y===b.y;
  function foodFor(snake, rng=Math.random) {
    const occupied = new Set(snake.map(p=>p.y*SIZE+p.x));
    const free=[];
    for(let i=0;i<SIZE*SIZE;i++) if(!occupied.has(i)) free.push(i);
    if(!free.length) return null;
    const i=free[Math.min(free.length-1,Math.max(0,Math.floor(rng()*free.length)))];
    return {x:i%SIZE,y:Math.floor(i/SIZE)};
  }
  function create(rng=Math.random) {
    const snake=[{x:10,y:10},{x:9,y:10},{x:8,y:10}];
    return {snake, direction:'right', queue:[], food:foodFor(snake,rng), score:0, outcome:null};
  }
  function turn(state, next) {
    if(state.outcome || !Object.hasOwn(DIRECTIONS,next) || state.queue.length>=2) return state;
    const last=state.queue.at(-1)||state.direction;
    const a=DIRECTIONS[last],b=DIRECTIONS[next];
    if(next===last || (a.x+b.x===0 && a.y+b.y===0)) return state;
    return {...state,queue:[...state.queue,next]};
  }
  function step(state,rng=Math.random) {
    if(state.outcome) return state;
    const direction=state.queue[0]||state.direction, delta=DIRECTIONS[direction];
    const head={x:state.snake[0].x+delta.x,y:state.snake[0].y+delta.y};
    const eating=state.food!==null && same(head,state.food);
    const body=eating?state.snake:state.snake.slice(0,-1);
    if(head.x<0||head.y<0||head.x>=SIZE||head.y>=SIZE||body.some(p=>same(p,head))) return {...state,outcome:'lost',queue:[]};
    const snake=[head,...body];
    const food=eating?foodFor(snake,rng):state.food;
    return {snake,direction,queue:state.queue.slice(1),food,score:state.score+(eating?10:0),outcome:food===null?'won':null};
  }
  const api=Object.freeze({SIZE,create,turn,step,foodFor});
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.SnakeEngine=api;
})(typeof globalThis==='object'?globalThis:this);
