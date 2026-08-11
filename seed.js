const users = [
  { username: 'synth', password: 'SjbHkV678.KJbgJG57!', role: 'admin' },
  { username: 'mert', password: 'GFhbsvBt.vGb238704!xs', role: 'admin' },
  { username: 'lexus', password: 'bhJkLHhKL.23kbF!', role: 'moderator' }
];

async function seed() {
  for (const u of users) {
    try {
      const res = await fetch('https://devspace-backend-f5pe.onrender.com/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(u)
      });
      const data = await res.json();
      console.log(`User ${u.username}:`, data);
    } catch (e) {
      console.error(e);
    }
  }
}
seed();
