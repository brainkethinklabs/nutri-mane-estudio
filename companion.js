(() => {
  const pet=document.getElementById('maneCompanion'),avatar=document.getElementById('companionAvatar'),message=document.getElementById('companionMessage'),minimize=document.getElementById('companionMinimize');
  const preferenceKey='nutrimane-companion';
  let preferences={compact:false,side:'right'},drag=null,hideTimer,cheerTimer,lastMessage=0,index=0,suppressClick=false;
  try{const value=JSON.parse(localStorage.getItem(preferenceKey)||'{}');if(value&&typeof value==='object')preferences={...preferences,...value}}catch{}
  const poseInfo={
    saludo:{label:'Nutria saludando',badge:'¡Hola!'},
    animo:{label:'Nutria dando ánimo con pulgares arriba',badge:'¡Tú puedes!'},
    pensando:{label:'Nutria pensando con un libro',badge:'Paso a paso'},
    apoyo:{label:'Nutria ofreciendo apoyo con una pata en el corazón',badge:'Estoy contigo'},
    celebracion:{label:'Nutria celebrando con los brazos levantados',badge:'¡Lo lograste!'},
    descanso:{label:'Nutria respirando con calma',badge:'Respira'}
  };
  const entry=(text,pose)=>({text,pose});
  const encouragement=[
    entry('¡Hola! Te acompaño en este repaso. ¡Vamos juntas!','saludo'),
    entry('¡Tú puedes! Sigue así, una pregunta a la vez.','animo'),
    entry('Pensemos juntas: ¿cómo explicarías esta idea con tus palabras?','pensando'),
    entry('Si algo cuesta, aquí estoy. Equivocarse también enseña.','apoyo'),
    entry('¡Celebra tu esfuerzo! Cada pequeño avance cuenta.','celebracion'),
    entry('Respira y relaja los hombros. También mereces una pausa.','descanso')
  ];
  const sections={
    home:entry('¡Hola! Tu nutria está aquí para acompañarte. ¡Tú puedes!','saludo'),
    plan:entry('Elige un bloque. Paso a paso vas a lograrlo.','animo'),
    summary:entry('Lee una idea y luego explícala con tus palabras.','pensando'),
    flashcards:entry('Intenta recordarlo antes de mirar. Pensemos juntas.','pensando'),
    games:entry('¡Vamos a jugar y aprender! Cada intento suma.','animo'),
    quiz:entry('Respira y confía en lo que has practicado.','descanso'),
    memory:entry('Escribe lo que recuerdes. No tiene que ser perfecto.','apoyo')
  };
  const image=document.getElementById('companionImage');
  const badge=pet.querySelector('.companion-name');
  Object.keys(poseInfo).forEach(pose=>{const preload=new Image();preload.src='assets/mascota/'+pose+'.png'});
  image.addEventListener('error',()=>{if(!image.src.endsWith('/nutria-nutricionista.png'))image.src='assets/nutria-nutricionista.png'});
  function remember(){try{localStorage.setItem(preferenceKey,JSON.stringify(preferences))}catch{}}
  function speak(item,force=false){
    if(document.hidden)return;
    if(!force&&Date.now()-lastMessage<5000)return;
    lastMessage=Date.now();
    const pose=poseInfo[item.pose]?item.pose:'animo';
    image.src='assets/mascota/'+pose+'.png';image.alt=poseInfo[pose].label;
    pet.dataset.pose=pose;badge.textContent=poseInfo[pose].badge;
    message.textContent=item.text;pet.classList.remove('quiet');
    clampPosition();
    clearTimeout(hideTimer);hideTimer=setTimeout(()=>pet.classList.add('quiet'),12000);
    clearTimeout(cheerTimer);pet.classList.remove('cheering');
    if(pose==='celebracion'||pose==='animo'){void pet.offsetWidth;pet.classList.add('cheering');cheerTimer=setTimeout(()=>pet.classList.remove('cheering'),700)}
  }
  function clampPosition(){
    if(!Number.isFinite(preferences.x)||!Number.isFinite(preferences.y))return;
    const v=window.visualViewport,w=v?.width||window.innerWidth,h=v?.height||window.innerHeight;
    const nav=document.querySelector('.bottom-nav').getBoundingClientRect(),head=document.querySelector('.topbar').getBoundingClientRect();
    const minY=Math.max(8,Math.min(head.bottom+8,h-pet.offsetHeight-16));
    const maxY=Math.max(minY,Math.min(nav.top-8,h-16)-pet.offsetHeight);
    preferences.x=Math.max(8,Math.min(preferences.x,w-pet.offsetWidth-8));preferences.y=Math.max(minY,Math.min(preferences.y,maxY));
    pet.style.left=preferences.x+'px';pet.style.top=preferences.y+'px';pet.style.right='auto';pet.style.bottom='auto';
  }
  function apply(){
    pet.classList.toggle('compact',!!preferences.compact);minimize.textContent=preferences.compact?'+':'−';minimize.setAttribute('aria-label',preferences.compact?'Ampliar la nutria':'Reducir la nutria');minimize.setAttribute('aria-expanded',String(!preferences.compact));
    if(Number.isFinite(preferences.x))clampPosition();
    else{pet.style.left=preferences.side==='left'?'16px':'auto';pet.style.right=preferences.side==='right'?'16px':'auto';pet.style.top='auto';pet.style.bottom='calc(118px + env(safe-area-inset-bottom))'}
  }
  minimize.addEventListener('click',()=>{preferences.compact=!preferences.compact;apply();remember();if(!preferences.compact)speak(encouragement[index++%encouragement.length],true)});
  document.getElementById('companionMove').addEventListener('click',()=>{const rect=pet.getBoundingClientRect();preferences.side=rect.left<window.innerWidth/2?'right':'left';delete preferences.x;delete preferences.y;apply();remember()});
  avatar.addEventListener('click',()=>{if(suppressClick){suppressClick=false;return}if(preferences.compact){preferences.compact=false;apply();remember()}speak(encouragement[index++%encouragement.length],true)});
  avatar.addEventListener('pointerdown',e=>{if(e.button!==0)return;const r=pet.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top,moved:false};avatar.setPointerCapture(e.pointerId)});
  avatar.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>8)drag.moved=true;if(!drag.moved)return;pet.classList.add('dragging');preferences.x=drag.left+dx;preferences.y=drag.top+dy;clampPosition()});
  function endDrag(e){if(!drag||drag.id!==e.pointerId)return;suppressClick=drag.moved;drag=null;pet.classList.remove('dragging');remember()}
  avatar.addEventListener('pointerup',endDrag);avatar.addEventListener('pointercancel',endDrag);
  window.addEventListener('resize',apply);window.visualViewport?.addEventListener('resize',apply);
  document.addEventListener('mane:section',e=>speak(sections[e.detail.view]||encouragement[index++%encouragement.length],true));
  document.addEventListener('mane:practice',e=>speak(e.detail.success?entry('¡Sigue así! Estás construyendo tu aprendizaje.','animo'):entry('Equivocarse también enseña. ¡Lo intentamos otra vez!','apoyo'),true));
  document.addEventListener('mane:complete',()=>speak(entry('¡Lo lograste! Celebremos este paso. ¡Qué buen esfuerzo!','celebracion'),true));
  document.addEventListener('mane:break',()=>speak(entry('¡Buen trabajo! Respira y toma una pausa de cinco minutos.','descanso'),true));
  setInterval(()=>{if(!document.hidden&&!preferences.compact&&!document.querySelector('dialog[open]')&&Date.now()-lastMessage>70000)speak(encouragement[index++%encouragement.length])},15000);
  apply();speak(sections.home,true);
})();
