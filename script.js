(function(){
  var q=document.getElementById('q');
  var buttons=document.querySelectorAll('[data-filter]');
  var cards=Array.prototype.slice.call(document.querySelectorAll('.card'));
  var periods=Array.prototype.slice.call(document.querySelectorAll('.period'));
  var count=document.getElementById('count');
  var filter='all';
  function apply(){
    var term=(q&&q.value||'').trim().toLowerCase();
    var visible=0;
    cards.forEach(function(c){
      var kind=c.getAttribute('data-kind')||'';
      var okFilter=(filter==='all'||kind===filter);
      var okTerm=(!term||c.textContent.toLowerCase().indexOf(term)>-1);
      var show=okFilter&&okTerm;
      c.classList.toggle('hidden',!show);
      if(show)visible++;
    });
    periods.forEach(function(p){
      if(p.querySelector('.toolbar'))return;
      var any=p.querySelector('.card:not(.hidden)');
      if(p.querySelector('.card'))p.classList.toggle('hidden',!any);
    });
    if(count)count.textContent='显示 '+visible+' 条（共 '+cards.length+' 条）';
  }
  buttons.forEach(function(b){b.addEventListener('click',function(){
    buttons.forEach(function(x){x.classList.remove('active')});
    b.classList.add('active');filter=b.getAttribute('data-filter');apply();
  })});
  if(q)q.addEventListener('input',apply);
  apply();
})();
