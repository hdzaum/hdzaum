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
})();
