(() => {
  const screens = [...document.querySelectorAll('.screen')];
  function go(id){
    screens.forEach(s => s.classList.toggle('active', s.id === id));
    window.scrollTo({top:0,behavior:'smooth'});
  }
  document.querySelectorAll('[data-go]').forEach(btn => btn.addEventListener('click', () => go(btn.dataset.go)));
  const noBtn = document.getElementById('noBtn');
  let noCount = 0;
  noBtn.addEventListener('click', () => {
    noCount++;
    const messages = ['Are you sure? 🥺','Nope, try YES! 😭','That button is shy!','Okay, you win... press YES ❤️'];
    noBtn.textContent = messages[Math.min(noCount-1,messages.length-1)];
    if(noCount >= 4){ noBtn.disabled = true; noBtn.style.opacity = '.55'; }
    else {
      noBtn.style.transform = `translate(${(Math.random()-.5)*35}px,${(Math.random()-.5)*18}px)`;
    }
  });
  function attachPhoto(input, target){
    input.addEventListener('change', () => {
      const file = input.files && input.files[0];
      if(!file || !file.type.startsWith('image/')) return;
      const url = URL.createObjectURL(file);
      let img = target.querySelector('img');
      if(!img){ img=document.createElement('img'); target.appendChild(img); }
      if(img.dataset.url) URL.revokeObjectURL(img.dataset.url);
      img.src=url; img.dataset.url=url;
    });
  }
  attachPhoto(document.getElementById('mainPhoto'),document.getElementById('mainPhotoPlaceholder'));
  document.querySelectorAll('.memory-slot input').forEach(input => attachPhoto(input,input.closest('.memory-slot')));
  document.getElementById('blowBtn').addEventListener('click', () => {
    document.getElementById('flame').classList.add('off');
    document.getElementById('wishText').textContent='Your wish is on its way. Happy Birthday, Ankush! ♥';
    document.getElementById('blowBtn').textContent='WISH SENT! ✨';
    document.getElementById('blowBtn').disabled=true;
  });
  document.getElementById('againBtn').addEventListener('click', () => {
    noCount=0; noBtn.disabled=false; noBtn.textContent='NO'; noBtn.style.opacity='1'; noBtn.style.transform='';
    document.getElementById('flame').classList.remove('off');
    document.getElementById('wishText').textContent='Close your eyes and think of something lovely.';
    document.getElementById('blowBtn').disabled=false; document.getElementById('blowBtn').textContent='BLOW THE CANDLES ✨';
    go('welcome');
  });
})();