(function(){
var BP=900;
var b=document.getElementById('burger'),m=document.getElementById('mobmenu');
if(b&&m){
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
window.matchMedia('(min-width:'+(BP+1)+'px)').addEventListener('change',function(e){if(e.matches){m.classList.remove('open');b.setAttribute('aria-expanded','false');}});
}
})();
