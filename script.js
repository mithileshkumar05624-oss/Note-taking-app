function signup() {
  const username = document.getElementById("newUsername").value.trim();
  const password = document.getElementById("newPassword").value.trim();
  const signupMsg = document.getElementById("signup-msg");

  if (!username || !password) {
    signupMsg.textContent = "Please fill all fields!";
    signupMsg.style.color = "red";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (users[username]) {
    signupMsg.textContent = "Username already exists!";
    signupMsg.style.color = "red";
    return;
  }

  users[username] = password;
  localStorage.setItem("users", JSON.stringify(users));

  signupMsg.textContent = "Account created! Redirecting to login...";
  signupMsg.style.color = "green";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
}


function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("error-msg");

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (users[username] && users[username] === password) {
    localStorage.setItem("loggedInUser", username);
    window.location.href = "notes.html";
  } else {
    errorMsg.textContent = "Invalid username or password!";
  }
}


function saveNote() {
  const noteInput = document.getElementById("noteInput").value.trim();
  const username = localStorage.getItem("loggedInUser");

  if (noteInput) {
    let notes = JSON.parse(localStorage.getItem(username + "_notes")) || [];
    notes.push(noteInput);
    localStorage.setItem(username + "_notes", JSON.stringify(notes));
    document.getElementById("noteInput").value = "";
    loadNotes();
  }
}


function loadNotes() {
  const username = localStorage.getItem("loggedInUser");
  if (!username) {
    window.location.href = "index.html";
    return;
  }

  const notesList = document.getElementById("notesList");
  notesList.innerHTML = "";

  let notes = JSON.parse(localStorage.getItem(username + "_notes")) || [];
  notes.forEach((note, index) => {
    let li = document.createElement("li");

    
    let span = document.createElement("span");
    span.textContent = note;

    
    let btn = document.createElement("button");
    btn.textContent = "✖";
    btn.className = "delete-btn"; 
    btn.onclick = function () {
      deleteNote(index);
    };

    li.appendChild(span);
    li.appendChild(btn);
    notesList.appendChild(li);
  });

  document.getElementById("welcome").textContent = "Welcome, " + username + "!";
}

function deleteNote(index) {
  const username = localStorage.getItem("loggedInUser");
  let notes = JSON.parse(localStorage.getItem(username + "_notes")) || [];

  notes.splice(index, 1);
  localStorage.setItem(username + "_notes", JSON.stringify(notes));
  loadNotes();
}


function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}


if (window.location.pathname.includes("notes.html")) {
  loadNotes();
}





let li = document.createElement("li");

let span = document.createElement("span");
span.textContent = note;

let btn = document.createElement("button");
btn.textContent = "✖";
btn.className = "delete-btn";
btn.onclick = function () {
  deleteNote(index);
};

li.appendChild(span);
li.appendChild(btn);
notesList.appendChild(li);
