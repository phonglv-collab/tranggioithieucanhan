
function pad(n){ return n.toString().padStart(2,'0'); }
function updateClock(){
  const now = new Date();
  const hh=pad(now.getHours()), mm=pad(now.getMinutes()), ss=pad(now.getSeconds());
  const opts = { weekday:'long', year:'numeric', month:'2-digit', day:'2-digit' };
  document.querySelectorAll('[data-clock-time]').forEach(el=> el.textContent = `${hh}:${mm}:${ss}`);
  document.querySelectorAll('[data-clock-date]').forEach(el=> el.textContent =
    new Intl.DateTimeFormat('vi-VN', opts).format(now)
  );
}
setInterval(updateClock, 1000); updateClock();

// Simple client-side form handler (no backend)
document.addEventListener('submit', function(e){
  const form = e.target.closest('form[data-register]');
  if(!form) return;
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const msg = `Cảm ơn ${data.hoten || 'bạn'} đã đăng ký môn ${data.khoahoc || ''}. ` +
              `Chúng tôi sẽ liên hệ qua ${data.email || data.dienthoai || 'thông tin bạn cung cấp'}.`;
  alert(msg);
  form.reset();
});
