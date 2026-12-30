/* Liga o tema de Ano Novo (anonovo.css) de 01/01/2027 00h00 até 07/01/2027 às 22h30, horário de Brasília,
   que é quando as lives voltam. Depois disso o site volta sozinho pro laranja e preto. */
(function(){
  var INICIO=Date.parse('2027-01-01T00:00:00-03:00'), FIM=Date.parse('2027-01-07T22:30:00-03:00');
  if(Date.now()>=FIM) return;
  var raiz=document.documentElement, ligado=false;

  /* quem estiver com a página aberta na hora vê a troca sem recarregar (não derruba o player da live) */
  function desliga(){
    ligado=false;
    raiz.classList.remove('anonovo');
    document.querySelectorAll('.an-ceu,.an-luzes,.an-taca,.an-cidade').forEach(function(e){e.parentNode.removeChild(e)});
    window.removeEventListener('resize',luzes);
    document.dispatchEvent(new Event('anonovo-troca'));
  }
  function depois(fn,quando){var ms=quando-Date.now();if(ms<2147483647) setTimeout(fn,Math.max(0,ms)+500)}
  function liga(){
    ligado=true;
    raiz.classList.add('anonovo');
    document.dispatchEvent(new Event('anonovo-troca'));
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',enfeita); else enfeita();
    depois(desliga,FIM);
  }

  var calmo=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var OURO=['#f2b632','#ffdc7d','#fff6dc','#c98a12'];

  function taca(lado){
    return '<svg class="an-taca '+lado+'" viewBox="0 0 60 130" aria-hidden="true">'+
      '<path d="M17 30H43L40 66Q38 80 30 82Q22 80 20 66Z" fill="#f2b632" opacity=".9"/>'+
      '<path d="M17 30H43L42.6 36H17.4Z" fill="#fff6dc"/>'+
      '<g fill="#fff6dc"><circle cx="27" cy="68" r="1.8"/><circle cx="33" cy="58" r="1.6"/><circle cx="26" cy="50" r="1.4"/><circle cx="34" cy="44" r="1.8"/></g>'+
      '<path d="M15 12L20 66Q22 80 30 82Q38 80 40 66L45 12M30 82V120M17 122Q30 116 43 122" fill="none" stroke="#ffdc7d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'+
      '<path d="M51 6l1.8 4.6 4.6 1.8-4.6 1.8L51 18.8l-1.8-4.6-4.6-1.8 4.6-1.8z" fill="#fff6dc"/></svg>';
  }

  function luzes(){
    var el=document.querySelector('.an-luzes');
    if(!el){el=document.createElement('div');el.className='an-luzes';el.setAttribute('aria-hidden','true');document.body.insertBefore(el,document.body.firstChild)}
    var w=raiz.clientWidth,n=Math.max(3,Math.round(w/130)),p=w/n,fio='M0 2',b='',c=['#f2b632','#fff6dc','#ffdc7d'],k=0;
    for(var i=0;i<n;i++){
      fio+='Q'+(i*p+p/2)+' 26 '+((i+1)*p)+' 2';
      for(var j=0;j<4;j++){
        var t=(j+.5)/4,x=(i+t)*p,y=2+48*t*(1-t),q=k++%3;
        b+='<g class="b b'+q+'"><circle cx="'+x+'" cy="'+(y+7)+'" r="8" fill="'+c[q]+'" opacity=".28"/><ellipse cx="'+x+'" cy="'+(y+6)+'" rx="3.6" ry="5" fill="'+c[q]+'"/></g>';
      }
    }
    el.innerHTML='<svg width="'+w+'" height="34"><path d="'+fio+'" fill="none" stroke="#6b4d12" stroke-width="2"/>'+b+'</svg>';
  }

  /* prédios com janelas acesas e o 2027 no meio */
  function cidade(){
    var d='',j='',x=0,k=0,h=[58,84,46,96,70,108,62,88,52,100],l=[44,36,52,40,48,34,56,38];
    while(x<1500){
      var a=h[k%10],w=l[k%8],y=150-a;
      d+='<rect x="'+x+'" y="'+y+'" width="'+(w+1)+'" height="'+a+'" fill="'+(k%2?'#1c1405':'#120d03')+'"/><path d="M'+x+' '+y+'h'+w+'" stroke="#6b4d12" stroke-width="1.5"/>';
      for(var r=0;r*13+12<a;r++) for(var c=0;c*11+9<w-4;c++) if((r*7+c*5+k*3)%4===0) j+='<rect x="'+(x+7+c*11)+'" y="'+(y+9+r*13)+'" width="4.5" height="6" fill="#f2b632" opacity="'+((r+c+k)%3?'.55':'.95')+'"/>';
      x+=w;k++;
    }
    var t=document.createElement('div');
    t.innerHTML='<svg class="an-cidade" viewBox="0 0 1500 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+
      '<g opacity=".8">'+d+j+'</g>'+
      '<text x="750" y="128" text-anchor="middle" font-family="Poppins,system-ui,sans-serif" font-weight="800" font-size="92" letter-spacing="2" fill="#ffdc7d" stroke="#000" stroke-width="10" paint-order="stroke" stroke-linejoin="round" style="filter:drop-shadow(0 0 10px rgba(242,182,50,.75))">2027</text></svg>';
    document.body.appendChild(t.firstChild);
  }

  /* confete caindo e fogos de vez em quando, tudo atrás do conteúdo */
  function ceu(){
    var cv=document.createElement('canvas'),c=cv.getContext('2d'),W,H,f=[],fg=[],antes=0,prox=.2;
    cv.className='an-ceu';cv.setAttribute('aria-hidden','true');
    document.body.insertBefore(cv,document.body.firstChild);
    function papel(topo){return {x:Math.random()*W,y:topo?-10:Math.random()*H,w:3+Math.random()*4,v:20+Math.random()*34,g:Math.random()*6.3,r:1+Math.random()*2.5,a:.25+Math.random()*.35,c:OURO[Math.random()*4|0]}}
    function fogo(x,y,t){
      var p=[],n=34+(Math.random()*14|0),R=(W<700?70:115)*(.75+Math.random()*.5);
      for(var i=0;i<n;i++) p.push([6.283*i/n+Math.random()*.12,.5+Math.random()*.55,OURO[Math.random()*3|0]]);
      fg.push({x:x,y:y,R:R,t:t||0,p:p});
    }
    function tamanho(){
      var d=Math.min(window.devicePixelRatio||1,2),nw=cv.clientWidth,nh=cv.clientHeight;
      if(!nw||(nw===W&&nh===H)) return;
      W=nw;H=nh;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
      var n=Math.min(90,Math.round(W*H/8500));
      while(f.length<n) f.push(papel());
      f.length=n;
      if(calmo){fg=[];fogo(W*.14,H*.24,.7);fogo(W*.86,H*.16,.7);pinta(0)}
    }
    function pinta(dt){
      var i,o;
      c.clearRect(0,0,W,H);c.lineCap='round';c.lineWidth=1.8;
      for(i=fg.length-1;i>=0;i--){
        o=fg[i];o.t+=dt;
        if(o.t>=1.9){fg.splice(i,1);continue}
        var u=o.t/1.9,e=1-Math.pow(1-u,3),z=Math.max(0,e-.28),q=60*u*u;
        c.globalAlpha=.5*Math.min(1,(1-u)*1.6);
        for(var j=0;j<o.p.length;j++){
          var p=o.p[j],k=p[1]*o.R,cs=Math.cos(p[0])*k,sn=Math.sin(p[0])*k;
          c.strokeStyle=p[2];c.beginPath();c.moveTo(o.x+cs*z,o.y+sn*z+q*.7);c.lineTo(o.x+cs*e,o.y+sn*e+q);c.stroke();
        }
      }
      for(i=0;i<f.length;i++){
        o=f[i];o.y+=o.v*dt;o.g+=o.r*dt;o.x+=Math.sin(o.g)*14*dt;
        if(o.y>H+10) o=f[i]=papel(true);
        c.save();c.globalAlpha=o.a;c.fillStyle=o.c;c.translate(o.x,o.y);c.rotate(o.g);
        c.scale(1,.35+.65*Math.abs(Math.cos(o.g*1.7)));c.fillRect(-o.w/2,-o.w*.9,o.w,o.w*1.8);c.restore();
      }
    }
    function anda(t){
      if(!ligado) return;
      var dt=Math.min(.05,(t-antes)/1000);antes=t;prox-=dt;
      if(prox<=0){
        var lado=Math.random()<.5?Math.random()*.28:1-Math.random()*.28;
        fogo(W*lado,H*(.08+Math.random()*.42));prox=.9+Math.random()*1.3;
      }
      pinta(dt);requestAnimationFrame(anda);
    }
    tamanho();window.addEventListener('resize',tamanho);
    if(!calmo) requestAnimationFrame(anda);
  }

  function enfeita(){
    if(!ligado) return;
    ceu();luzes();cidade();
    var topo=document.querySelector('.hero,.top');
    if(topo) topo.insertAdjacentHTML('beforeend',taca('e')+taca('d'));
    window.addEventListener('resize',luzes);
  }
  /* antes da virada fica tudo normal; quem estiver com a página aberta à meia-noite vê o tema ligar */
  if(Date.now()>=INICIO) liga(); else depois(liga,INICIO);
})();
