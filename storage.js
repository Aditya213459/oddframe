const forget = document.getElementById('forget');
if (forget) forget.onclick = () => {
  try {
    localStorage.removeItem('of2');
    document.getElementById('feedback').textContent = 'Intro preference cleared. Your next visit will play the full intro unless reduced motion is on.';
  } catch {
    document.getElementById('feedback').textContent = 'Storage is unavailable. You can clear site data in your browser settings.';
  }
};
