(function(){
var K='todo-demo-v1',items=JSON.parse(localStorage.getItem(K)||'null')||[{id:1,t:'Review the portfolio',p:'high',d:false},{id:2,t:'Write unit tests',p:'med',d:false},{id:3,t:'Drink water',p:'low',d:true}];
var flt='all',list=document.getElementById('list');
function save(){localStorage.setItem(K,JSON.stringify(items))}
function render(){list.innerHTML='';var v=items.filter(function(i){return flt==='all'||(flt==='done')===i.d});
if(!v.length)list.innerHTML='<li class="empty" style="display:block;border:0">Nothing here</li>';
v.forEach(function(i){var li=document.createElement('li');li.className=i.p+(i.d?' done':'');
var c=document.createElement('input');c.type='checkbox';c.checked=i.d;c.onchange=function(){i.d=c.checked;save();render()};
var s=document.createElement('span');s.textContent=i.t;var x=document.createElement('button');x.className='x';x.textContent='\u2715';x.setAttribute('aria-label','Delete');x.onclick=function(){items=items.filter(function(o){return o!==i});save();render()};
li.append(c,s,x);list.appendChild(li)});
var a=items.filter(function(i){return!i.d}).length;document.getElementById('count').textContent=a+' active / '+items.length+' total'}
document.getElementById('f').onsubmit=function(e){e.preventDefault();var t=document.getElementById('t');var v=t.value.trim();if(!v)return;items.unshift({id:Date.now(),t:v,p:document.getElementById('p').value,d:false});t.value='';save();render()};
document.querySelectorAll('#flt button').forEach(function(b){b.onclick=function(){flt=b.dataset.f;document.querySelectorAll('#flt button').forEach(function(o){o.classList.toggle('on',o===b)});render()}});
document.getElementById('clr').onclick=function(){items=items.filter(function(i){return!i.d});save();render()};
render()})();
