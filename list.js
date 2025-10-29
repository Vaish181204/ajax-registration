  const STORAGE_KEY = 'users';
  const tbody = document.querySelector('#userTable tbody');
  const count = document.getElementById('count');
  const clearBtn = document.getElementById('clearBtn');

  function loadUsers(){ try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch(e){ return []; } }

  function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  function render(){
    const users = loadUsers();
    tbody.innerHTML = '';
    if(!users.length){
      tbody.innerHTML = '<tr><td colspan="4">No users found.</td></tr>';
    } else {
      users.forEach(u=>{
        const tr = document.createElement('tr');
        tr.innerHTML = `
        <td>${u.id}</td>
        <td>${escapeHtml(u.name)}</td>
        <td>${escapeHtml(u.email)}</td>
        <td>${new Date(u.createdAt).toLocaleString()}</td>
        <td>
            <button onclick="editUser('${u.id}')">Edit</button>
            <button onclick="deleteUser('${u.id}')">Delete</button>
        </td>`;
        tbody.appendChild(tr);
      });
    }
    count.textContent = `Total users: ${users.length}`;
  }

    function deleteUser(id) {
        console.log("DELETE CLICKED FOR:", id); 
        let users = JSON.parse(localStorage.getItem("users")) || [];
        users = users.filter(user => user.id != id);  // remove only selected
        localStorage.setItem("users", JSON.stringify(users));
        location.reload();  // refresh list
    }

    function editUser(id) {
        let users = JSON.parse(localStorage.getItem("users")) || [];
        let user = users.find(u => u.id == id);

        if (!user) return alert("User not found!");

        // Ask user for new values
        let newName = prompt("Enter new name:", user.name);
        if (!newName) return; // if cancelled or empty

        let newEmail = prompt("Enter new email:", user.email);
        if (!newEmail) return;

        // Update values
        user.name = newName;
        user.email = newEmail;

        // Save back to localStorage
        localStorage.setItem("users", JSON.stringify(users));
        alert("User updated successfully!");
        location.reload(); // refresh table
    }

  clearBtn.addEventListener('click', ()=>{
    if(confirm('Clear users from localStorage?')){
      localStorage.removeItem(STORAGE_KEY);
      render();
    }
  });

  render();

