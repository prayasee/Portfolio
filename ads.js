/* Adsterra ad units for prayas.me. Set any flag to false to switch that unit off. */
(function(){
var C={skipHome:false,banner:true,native:true,popunder:true,socialBar:true,smartlink:true};
if(C.skipHome&&document.body.classList.contains('home'))return;
var K={728:['83b5af028b00bc8447909b0cbfd89089',90],468:['69113f02b5bede1ee1c2c66d79ffa44e',60],320:['d23709a81eafc377567e017ac88b0a19',50]};
function ld(src){var s=document.createElement('script');s.src=src;s.setAttribute('data-cfasync','false');document.body.appendChild(s)}
function banner(w){var k=K[w],f=document.createElement('iframe');f.width=w;f.height=k[1];f.title='Advertisement';f.loading='lazy';f.setAttribute('scrolling','no');
f.srcdoc='<body style="margin:0"><script>atOptions={key:"'+k[0]+'",format:"iframe",height:'+k[1]+',width:'+w+',params:{}};<\/script><script src="https://www.highperformanceformat.com/'+k[0]+'/invoke.js"><\/script></body>';return f}
function run(){
var foot=document.querySelector('.foot');
if(foot&&(C.banner||C.native)){var d=document.createElement('div');d.className='adslot';d.innerHTML='<small>ADVERTISEMENT</small>';
if(C.banner)d.appendChild(banner(innerWidth>=768?728:innerWidth>=480?468:320));
if(C.native){var n=document.createElement('div');n.id='container-9113b1c5b7f1c4f7cb90cf5c6196d86a';d.appendChild(n);var s=document.createElement('script');s.async=true;s.setAttribute('data-cfasync','false');s.src='https://bicea.org/21/9113b1c5b7f1c4f7cb90cf5c6196d86a';d.appendChild(s)}
foot.parentNode.insertBefore(d,foot)}
if(C.socialBar)ld('https://bicea.org/14/6304e8470e2d215f0a3f06e453202464');
if(C.popunder)ld('https://afders.org/1/2fa7106876f5146411807218651cb555');
if(C.smartlink){var l=document.querySelector('.foot-links');if(l){var a=document.createElement('a');a.href='https://arwf.org/4/9e72e27150472863158518ec350de5f3';a.target='_blank';a.rel='sponsored noopener';a.textContent='Sponsored \u2197';l.appendChild(a)}}}
if(document.readyState==='complete')setTimeout(run,1500);else addEventListener('load',function(){setTimeout(run,1500)});
})();