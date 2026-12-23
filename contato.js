/* E-mail de parcerias (usado no index, setup e sobre).
   - data-copiar-email: clicar copia o endereço e mostra "Copiado".
   - data-proposta: no computador abre o Gmail no navegador; no celular segue o mailto (app de e-mail).
   Sem JavaScript, os links continuam funcionando como mailto. */
(function(){
  var EMAIL='hdzaum.contato@gmail.com', ASSUNTO='Parceria hdzaum';

  function copiar(ok,falhou){
    function antigo(){
      var t=document.createElement('textarea'),deu=false;
      t.value=EMAIL;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
      document.body.appendChild(t);t.select();
      try{deu=document.execCommand('copy')}catch(e){}
      document.body.removeChild(t);
      deu?ok():falhou();
    }
    if(navigator.clipboard&&window.isSecureContext) navigator.clipboard.writeText(EMAIL).then(ok,antigo);
    else antigo();
  }

  document.querySelectorAll('[data-copiar-email]').forEach(function(el){
    var texto=el.textContent,timer;
    el.title='Clique pra copiar o e-mail';
    el.setAttribute('aria-live','polite');
    function mostrar(msg,tempo){
      el.style.minWidth=el.getBoundingClientRect().width+'px';
      el.style.textAlign='center';
      el.textContent=msg;
      clearTimeout(timer);
      timer=setTimeout(function(){el.textContent=texto;el.style.minWidth='';el.style.textAlign=''},tempo);
    }
    el.addEventListener('click',function(ev){
      ev.preventDefault();
      copiar(function(){mostrar('Copiado',1800)},function(){mostrar(EMAIL,8000)});
    });
  });

  if(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches){
    document.querySelectorAll('[data-proposta]').forEach(function(a){
      a.href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(EMAIL)+'&su='+encodeURIComponent(ASSUNTO);
      a.target='_blank';a.rel='noopener noreferrer';
    });
  }
})();
