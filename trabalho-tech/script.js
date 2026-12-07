(function(){
  var toggle=document.getElementById('toggleAll');
  var items=document.querySelectorAll('#politica details');
  toggle.addEventListener('click',function(){
    var open=Array.prototype.some.call(items,function(d){return !d.open});
    items.forEach(function(d){d.open=open});
    toggle.textContent=open?'Fechar todas':'Abrir todas';
  });

  var common=['123456','12345678','senha','password','qwerty','admin','abc123','111111'];
  var rules=[
    {t:'Pelo menos 14 caracteres',f:function(p){return p.length>=14}},
    {t:'Letras maiúsculas e minúsculas',f:function(p){return /[a-z]/.test(p)&&/[A-Z]/.test(p)}},
    {t:'Pelo menos um número',f:function(p){return /\d/.test(p)}},
    {t:'Pelo menos um símbolo (ex.: - _ ! @)',f:function(p){return /[^A-Za-z0-9]/.test(p)}},
    {t:'Sem sequências óbvias (123456, senha, qwerty…)',f:function(p){
      var l=p.toLowerCase();return !common.some(function(c){return l.indexOf(c)>-1})&&!/(.)\1{3,}/.test(p)}}
  ];
  var pw=document.getElementById('pw'),bar=document.getElementById('bar'),
      verdict=document.getElementById('verdict'),list=document.getElementById('checks');
  rules.forEach(function(r){var li=document.createElement('li');li.textContent=r.t;list.appendChild(li)});
  function update(){
    var p=pw.value,score=0;
    rules.forEach(function(r,i){var ok=p.length>0&&r.f(p);list.children[i].className=ok?'ok':'';if(ok)score++});
    bar.style.width=(score/rules.length*100)+'%';
    bar.style.background=score<3?'var(--alert)':score<5?'#D9A21B':'var(--ok)';
    verdict.textContent=!p?'Aguardando digitação.':score<3?'Fraca: não atende à política.':score<5?'Média: quase lá.':'Forte: atende à política.';
  }
  pw.addEventListener('input',update);
})();
