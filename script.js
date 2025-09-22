
(function(){
  function updateCountdown(){
    const wedding = new Date("2025-10-04T19:00:00");
    const now = new Date();
    const diff = wedding - now;
    const el = document.getElementById('countdown');
    if (!el) return;
    if (diff<=0){ el.textContent = "Bugün! Görüşürüz."; return; }
    const days = Math.floor(diff/86400000);
    const hrs = Math.floor((diff%86400000)/3600000);
    const mins = Math.floor((diff%3600000)/60000);
    el.textContent = days + " gün " + hrs + " saat " + mins + " dakika kaldı";
  }
  updateCountdown();
  setInterval(updateCountdown, 60000);
})();

document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('katilimForm');
  const thank = document.getElementById('tesekkurMesaji');
  if (!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const data = new FormData(form);
    fetch(form.action, {
      method: "POST",
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    }).then(response => {
      if (response.ok || response.type === 'opaque'){
        form.style.display = 'none';
        if (thank) thank.style.display = 'block';
      } else {
        form.style.display = 'none';
        if (thank) thank.style.display = 'block';
      }
    }).catch(err => {
      form.style.display = 'none';
      if (thank) thank.style.display = 'block';
    });
  });
});
