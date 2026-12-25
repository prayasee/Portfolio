(function(){
document.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('.card,.proj,.row');if(c){var r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}},{passive:true});
document.addEventListener('click',function(e){
var z=e.target.closest('a[data-zoom]');
if(z){e.preventDefault();var o=document.createElement('div');o.className='zm';var i=new Image();i.src=z.href;i.alt=z.dataset.cap||'';o.appendChild(i);o.onclick=function(){o.remove()};document.body.appendChild(o);return}
var a=e.target.closest('a[href]');
if(a&&!e.defaultPrevented&&a.origin===location.origin&&/\.html$/.test(a.pathname)&&!a.target&&!a.hash&&e.button===0&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();document.body.classList.add('leaving');setTimeout(function(){location.href=a.href},220)}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=document.querySelector('.zm');if(o)o.remove()}});
})();