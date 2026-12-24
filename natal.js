/* Liga o tema de Natal (natal.css) até 25/12/2026 23h59, horário de Brasília.
   Em 26/12 às 00h00 o site volta sozinho pro laranja e preto. */
(function(){
  var FIM=Date.parse('2026-12-26T00:00:00-03:00'), falta=FIM-Date.now();
  if(falta<=0) return;
  document.documentElement.classList.add('natal');
  var cor=document.querySelector('meta[name="theme-color"]');
  if(cor) cor.setAttribute('content','#8c0d18');
  /* quem estiver com a página aberta na virada também vê a troca */
  if(falta<2147483647) setTimeout(function(){location.reload()},falta+1000);

  var calmo=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  function arvore(lado){
    return '<svg class="natal-arvore '+lado+'" viewBox="0 0 100 140" aria-hidden="true">'+
      '<rect x="43" y="116" width="14" height="20" rx="2" fill="#4a2412"/>'+
      '<path d="M50 62L92 118H8Z" fill="#0d5231"/><path d="M50 38L82 88H18Z" fill="#12673d"/><path d="M50 16L72 58H28Z" fill="#187a49"/>'+
      '<path d="M50 16L61 37Q55 33 50 38Q45 33 39 37Z" fill="#fff"/>'+
      '<path d="M22 82Q36 92 50 84T80 84M14 111Q32 121 50 113T88 112M31 53Q42 61 50 55T70 54" fill="none" stroke="#f6c544" stroke-width="2.5" stroke-linecap="round"/>'+
      '<g fill="#ff4a4a"><circle cx="42" cy="72" r="4"/><circle cx="66" cy="98" r="4.5"/><circle cx="28" cy="104" r="4"/></g>'+
      '<g fill="#fff"><circle cx="60" cy="74" r="3.5"/><circle cx="46" cy="101" r="4"/><circle cx="52" cy="46" r="3"/></g>'+
      '<path d="M50 2l3.6 8 8.7.9-6.5 5.8 1.9 8.5-7.7-4.4-7.7 4.4 1.9-8.5-6.5-5.8 8.7-.9z" fill="#ffe08a"/></svg>';
  }

  function luzes(){
    var el=document.querySelector('.natal-luzes');
    if(!el){el=document.createElement('div');el.className='natal-luzes';el.setAttribute('aria-hidden','true');document.body.insertBefore(el,document.body.firstChild)}
    var w=document.documentElement.clientWidth,n=Math.max(3,Math.round(w/130)),p=w/n,fio='M0 2',b='',c=['#ffe08a','#ffffff','#4fd18b'],k=0;
    for(var i=0;i<n;i++){
      fio+='Q'+(i*p+p/2)+' 26 '+((i+1)*p)+' 2';
      for(var j=0;j<4;j++){
        var t=(j+.5)/4,x=(i+t)*p,y=2+48*t*(1-t),q=k++%3;
        b+='<g class="b b'+q+'"><circle cx="'+x+'" cy="'+(y+7)+'" r="8" fill="'+c[q]+'" opacity=".28"/><ellipse cx="'+x+'" cy="'+(y+6)+'" rx="3.6" ry="5" fill="'+c[q]+'"/></g>';
      }
    }
    el.innerHTML='<svg width="'+w+'" height="34"><path d="'+fio+'" fill="none" stroke="#3d040a" stroke-width="2"/>'+b+'</svg>';
  }

  function bosque(){
    var d='',x=0,k=0,h=[70,98,60,86,110,66,92];
    while(x<1500){
      var a=h[k%7],l=a*.62;
      d+='<path d="M'+(x+l/2)+' '+(130-a)+'l'+(l*.3)+' '+(a*.4)+'h-'+(l*.12)+'l'+(l*.32)+' '+(a*.6)+'h-'+l+'l'+(l*.32)+' -'+(a*.6)+'h-'+(l*.12)+'z" fill="'+(k%2?'#0d5231':'#0a4529')+'"/>';
      x+=l*.8;k++;
    }
    var t=document.createElement('div');
    t.innerHTML='<svg class="natal-bosque" viewBox="0 0 1500 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+d+'<path d="M0 118Q190 98 380 114T760 112T1140 116T1500 108V130H0Z" fill="#fff"/></svg>';
    document.body.appendChild(t.firstChild);
  }

  function neve(){
    var cv=document.createElement('canvas'),c=cv.getContext('2d'),W,H,f=[],antes=0;
    cv.className='natal-neve';cv.setAttribute('aria-hidden','true');
    document.body.insertBefore(cv,document.body.firstChild);
    function floco(topo){return {x:Math.random()*W,y:topo?-6:Math.random()*H,r:1+Math.random()*2.6,v:22+Math.random()*38,g:Math.random()*6.3,a:.45+Math.random()*.5}}
    function tamanho(){
      var d=Math.min(window.devicePixelRatio||1,2),nw=cv.clientWidth,nh=cv.clientHeight;
      if(nw===W&&nh===H) return;
      W=nw;H=nh;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
      var n=Math.min(130,Math.round(W*H/5500));
      while(f.length<n) f.push(floco());
      f.length=n;
      if(calmo) pinta(0);
    }
    function pinta(dt){
      c.clearRect(0,0,W,H);c.fillStyle='#fff';
      for(var i=0;i<f.length;i++){
        var o=f[i];o.y+=o.v*dt;o.g+=dt;o.x+=Math.sin(o.g)*12*dt;
        if(o.y>H+6) o=f[i]=floco(true);
        c.globalAlpha=o.a;c.beginPath();c.arc(o.x,o.y,o.r,0,6.3);c.fill();
      }
    }
    function anda(t){pinta(Math.min(.05,(t-antes)/1000));antes=t;requestAnimationFrame(anda)}
    tamanho();window.addEventListener('resize',tamanho);
    if(!calmo) requestAnimationFrame(anda);
  }

  function enfeita(){
    neve();luzes();bosque();
    var topo=document.querySelector('.hero,.top');
    if(topo) topo.insertAdjacentHTML('beforeend',arvore('e')+arvore('d'));
    window.addEventListener('resize',luzes);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',enfeita); else enfeita();
})();
