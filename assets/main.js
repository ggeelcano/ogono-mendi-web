// Ogoño Mendi — interacciones
(function(){
  // Menú móvil
  var burger=document.querySelector('.burger');
  var menu=document.querySelector('.menu');
  if(burger&&menu){
    burger.addEventListener('click',function(){
      menu.classList.toggle('open');
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){menu.classList.remove('open');});
    });
  }
  // Header sombra al hacer scroll
  var nav=document.querySelector('header.nav');
  function onScroll(){
    if(!nav)return;
    if(window.scrollY>20){nav.style.boxShadow='0 8px 30px -18px rgba(0,0,0,.35)';}
    else{nav.style.boxShadow='none';}
  }
  window.addEventListener('scroll',onScroll);onScroll();

  // Reveal on scroll
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target);}});
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(function(el){obs.observe(el);});

  // Año footer
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();

  // Form reserva -> WhatsApp
  var form=document.getElementById('bookForm');
  if(form){
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var d=new FormData(form);
      var msg='Hola Arantza, quiero consultar disponibilidad en Ogoño Mendi:%0A%0A'+
        '• Nombre: '+(d.get('nombre')||'')+'%0A'+
        '• Habitación: '+(d.get('hab')||'Cualquiera')+'%0A'+
        '• Entrada: '+(d.get('entrada')||'')+'%0A'+
        '• Salida: '+(d.get('salida')||'')+'%0A'+
        '• Personas: '+(d.get('personas')||'')+'%0A'+
        '• Desayuno: '+(d.get('desayuno')||'')+'%0A'+
        '• Comentarios: '+(d.get('msg')||'-');
      window.open('https://wa.me/34657716648?text='+msg,'_blank');
    });
  }
})();
