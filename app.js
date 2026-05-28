// Shared utility for the DBMS Quiz app
function getCurrentUser() {
  const u = sessionStorage.getItem('dbmsCurrentUser');
  if (!u) { window.location.href = '../index.html'; return null; }
  return JSON.parse(u);
}
