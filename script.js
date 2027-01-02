
var btn=document.querySelector('.menu-btn'),nav=document.querySelector('nav.main');
if(btn&&nav){btn.addEventListener('click',function(){var open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',open?'true':'false');btn.textContent=open?'Close':'Menu';});}
var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();

var loader=document.querySelector('.page-loader');if(loader){setTimeout(function(){loader.remove();},980);}
