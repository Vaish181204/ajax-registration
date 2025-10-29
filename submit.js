(function(){
  const form = document.getElementById('regForm');
  const msg = document.getElementById('message');
  const STORAGE_KEY = 'users';

  function loadUsers(){ try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch(e){ return []; } }
  function saveUsers(arr){ localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); }
  function validateData(name,email,password){
    const errors=[];
    if(!name||name.trim().length<2) errors.push('Name >=2 chars.');
    if(!email||!/^\S+@\S+\.\S+$/.test(email)) errors.push('Valid email required.');
    if(!password||password.length<6) errors.push('Password >=6 chars.');
    return errors;
  }
  function makeUserObj(name,email,password){
    return {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password,
      createdAt: new Date().toISOString()
    };
  }

  async function sendToServer(user){
    const SERVER_URL = 'http://localhost:3000/register'; // change or leave - optional
    try {
      const res = await fetch(SERVER_URL, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(user)
      });
      if(!res.ok) throw new Error('Status ' + res.status);
      return { ok:true, data: await res.json() };
    } catch(err){
      return { ok:false, error: err.message };
    }
  }

  form.addEventListener('submit', async function(e){
    e.preventDefault();
    msg.textContent = '';

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const errors = validateData(name,email,password);
    if(errors.length){ msg.textContent = errors.join(' '); msg.style.color='red'; return; }

    const user = makeUserObj(name,email,password);

    // Save locally
    const users = loadUsers();
    users.push(user);
    saveUsers(users);

    // Try send to server (non-blocking)
    const serverResult = await sendToServer(user);
    if(!serverResult.ok){
      msg.textContent = 'Saved locally. Server not reachable: ' + serverResult.error;
      msg.style.color = 'orange';
    } else {
      msg.textContent = 'Registered and sent to server.';
      msg.style.color = 'green';
    }

    form.reset();
    setTimeout(()=> window.location.href = 'list.html', 700);
  });
})();
