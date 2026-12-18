(function(){
  var burger=document.getElementById('burger'), header=document.querySelector('header');
  if(burger&&header){
    burger.addEventListener('click',function(){
      var open=header.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded',open?'true':'false');
    });
  }
  var drops=Array.prototype.slice.call(document.querySelectorAll('.drop-btn'));
  drops.forEach(function(btn){
    btn.addEventListener('click',function(e){
      var d=btn.parentElement, open=d.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
      drops.forEach(function(other){
        if(other!==btn){
          other.parentElement.classList.remove('open');
          other.setAttribute('aria-expanded','false');
        }
      });
      e.stopPropagation();
    });
  });
  document.addEventListener('click',function(e){
    drops.forEach(function(btn){
      if(!btn.parentElement.contains(e.target)){
        btn.parentElement.classList.remove('open');
        btn.setAttribute('aria-expanded','false');
      }
    });
  });
  var car=document.getElementById('carousel');
  if(car){
    var track=car.querySelector('.c-track'),
        slides=car.querySelectorAll('.slide'),
        dots=car.querySelectorAll('.dot'), i=0;
    function go(n){
      i=(n+slides.length)%slides.length;
      track.style.transform='translateX(-'+(i*100)+'%)';
      Array.prototype.forEach.call(dots,function(d,j){
        d.classList.toggle('on',j===i);
      });
    }
    var prev=car.querySelector('.c-prev'), next=car.querySelector('.c-next');
    if(prev) prev.addEventListener('click',function(){go(i-1);});
    if(next) next.addEventListener('click',function(){go(i+1);});
    Array.prototype.forEach.call(dots,function(d,j){
      d.addEventListener('click',function(){go(j);});
    });
    var sx=null;
    track.addEventListener('touchstart',function(e){ sx=e.touches[0].clientX; },{passive:true});
    track.addEventListener('touchend',function(e){
      if(sx===null) return;
      var dx=e.changedTouches[0].clientX-sx;
      if(Math.abs(dx)>40){ go(dx<0? i+1 : i-1); }
      sx=null;
    },{passive:true});
  }
})

  // Waiting list form: opens the visitor's email app with the signup details.
  var wl=document.getElementById('waitlistForm');
  if(wl){
    var sel=document.getElementById('wl-course');
    var pre=new URLSearchParams(window.location.search).get('course');
    if(pre&&sel){
      Array.prototype.forEach.call(sel.options,function(o){ if(o.value===pre){ sel.value=pre; } });
    }
    wl.addEventListener('submit',function(e){
      e.preventDefault();
      var el=wl.elements;
      if(!el.wlname.value.trim()||!el.wlemail.value.trim()){ return; }
      var body='Name: '+el.wlname.value.trim()+'\nEmail: '+el.wlemail.value.trim()+'\nProgramme of interest: '+sel.value+'\n\nSent from the Abqa Learning waiting list form.';
      // Inbox that waiting-list signups go to. Swap this address any time.
      window.location.href='mailto:faizaanm1993@gmail.com?subject='+encodeURIComponent('Waiting list \u2014 '+sel.value)+'&body='+encodeURIComponent(body);
      var done=document.getElementById('wlDone'); if(done){ done.hidden=false; }
    });
  }
})();