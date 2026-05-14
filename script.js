// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginPage = document.getElementById("loginPage");
const userRole = document.getElementById("userRole");
const adminPanel = document.getElementById("adminPanel");
const notificationCount = document.getElementById("notificationCount");
const notificationDrawer = document.getElementById("notificationDrawer");
const notificationList = document.getElementById("notificationList");
const chatUsers = document.getElementById("chatUsers");
const chatHeader = document.getElementById("chatHeader");
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const groupTab = document.getElementById("groupTab");

let currentChat = { type: "group", target: "group" };

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

loginBtn.addEventListener("click", openLogin);
logoutBtn.addEventListener("click", logout);

function openLogin() {
  loginPage.classList.remove("hidden");
}

function closeLogin() {
  loginPage.classList.add("hidden");
}

function initializeData() {
  if (!localStorage.getItem("accounts")) {
    const defaultAccounts = [
      {
        username: "admin",
        password: "admin123",
        role: "admin",
        firstName: "Admin",
        middleName: "A",
        lastName: "User",
        suffix: "",
        birthday: "1990-01-01",
        bloodType: "O+",
        height: 170,
        weight: 70,
        bmi: 24.2,
        status: "Normal"
      }
    ];
    localStorage.setItem("accounts", JSON.stringify(defaultAccounts));
  }

  if (!localStorage.getItem("notifications")) {
    localStorage.setItem("notifications", JSON.stringify([
      {
        title: "Welcome to FitZone!",
        message: "Login as admin to add announcements and achievements.",
        type: "Announcement",
        date: new Date().toLocaleDateString()
      }
    ]));
  }

  if (!localStorage.getItem("messages")) {
    localStorage.setItem("messages", JSON.stringify([
      {
        from: "admin",
        to: "group",
        type: "group",
        text: "Welcome to FitZone chat!",
        time: new Date().toLocaleTimeString()
      }
    ]));
  }
}

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
  const user = accounts.find(u => u.username === username && u.password === password);

  if (!user) {
    alert("Invalid username or password.");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  updateUI();
  closeLogin();
}

function logout() {
  localStorage.removeItem("currentUser");
  updateUI();
}

function updateUI() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (currentUser) {
    userRole.innerText = `${currentUser.firstName} ${currentUser.lastName} (${currentUser.role})`;
    loginBtn.classList.add("hidden");
    logoutBtn.classList.remove("hidden");
    adminPanel.classList.toggle("hidden", currentUser.role !== "admin");
  } else {
    userRole.innerText = "Guest";
    loginBtn.classList.remove("hidden");
    logoutBtn.classList.add("hidden");
    adminPanel.classList.add("hidden");
  }

  renderPosts();
  renderNotifications();
  renderChatUsers();
  renderMessages();
}

function calculateBMI() {
  const heightValue = Number(document.getElementById("height").value);
  const weightValue = Number(document.getElementById("weight").value);

  if (!heightValue || !weightValue) {
    alert("Please fill all fields");
    return;
  }

  const height = heightValue / 100;
  const bmi = Number((weightValue / (height * height)).toFixed(1));
  let status = "";

  if (bmi < 18.5) {
    status = "Underweight";
  } else if (bmi < 25) {
    status = "Normal";
  } else {
    status = "Overweight";
  }

  document.getElementById("bmiResult").innerText = `BMI: ${bmi} (${status})`;
}

function updateAccountBMI() {
  const heightValue = Number(document.getElementById("newHeight").value);
  const weightValue = Number(document.getElementById("newWeight").value);

  if (!heightValue || !weightValue) {
    document.getElementById("accountBMIResult").innerText = "BMI will show here";
    return;
  }

  const height = heightValue / 100;
  const bmi = Number((weightValue / (height * height)).toFixed(1));
  let status = "";

  if (bmi < 18.5) {
    status = "Underweight";
  } else if (bmi < 25) {
    status = "Normal";
  } else {
    status = "Overweight";
  }

  document.getElementById("accountBMIResult").innerText = `BMI: ${bmi} (${status})`;
}

function createAccount() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser || currentUser.role !== "admin") {
    alert("Only admin can create accounts.");
    return;
  }

  const username = document.getElementById("newUsername").value.trim();
  const password = document.getElementById("newPassword").value;
  const firstName = document.getElementById("firstName").value.trim();
  const middleName = document.getElementById("middleName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const suffix = document.getElementById("suffix").value.trim();
  const birthday = document.getElementById("birthday").value;
  const bloodType = document.getElementById("bloodType").value.trim();
  const heightValue = Number(document.getElementById("newHeight").value);
  const weightValue = Number(document.getElementById("newWeight").value);

  if (!username || !password || !firstName || !lastName || !birthday || !bloodType || !heightValue || !weightValue) {
    alert("Complete all required fields");
    return;
  }

  const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
  if (accounts.some(acc => acc.username === username)) {
    alert("Username already exists.");
    return;
  }

  const height = heightValue / 100;
  const bmi = Number((weightValue / (height * height)).toFixed(1));
  const status = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : "Overweight";

  const newUser = {
    username,
    password,
    role: "member",
    firstName,
    middleName,
    lastName,
    suffix,
    birthday,
    bloodType,
    height: heightValue,
    weight: weightValue,
    bmi,
    status
  };

  accounts.push(newUser);
  localStorage.setItem("accounts", JSON.stringify(accounts));
  alert("Member account created successfully.");
  renderChatUsers();
}

function addNotification() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser || currentUser.role !== "admin") {
    alert("Only admin can create notifications.");
    return;
  }

  const title = document.getElementById("notifTitle").value.trim();
  const message = document.getElementById("notifMessage").value.trim();
  const type = document.getElementById("notifType").value;

  if (!title || !message) {
    alert("Complete notification fields.");
    return;
  }

  const notifications = JSON.parse(localStorage.getItem("notifications")) || [];
  notifications.unshift({
    title,
    message,
    type,
    date: new Date().toLocaleDateString()
  });
  localStorage.setItem("notifications", JSON.stringify(notifications));
  document.getElementById("notifTitle").value = "";
  document.getElementById("notifMessage").value = "";
  renderNotifications();
  alert("Notification published.");
}

function renderNotifications() {
  const notifications = JSON.parse(localStorage.getItem("notifications")) || [];
  notificationList.innerHTML = "";

  notifications.forEach(note => {
    const item = document.createElement("div");
    item.className = "notification-item";
    item.innerHTML = `
      <h4>${note.type}: ${note.title}</h4>
      <p>${note.message}</p>
      <small>${note.date}</small>
    `;
    notificationList.appendChild(item);
  });

  notificationCount.innerText = notifications.length;
  notificationCount.classList.toggle("hidden", notifications.length === 0);
}

function toggleNotifications() {
  notificationDrawer.classList.toggle("hidden");
}

function renderPosts() {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const container = document.getElementById("postsContainer");
  container.innerHTML = "";

  posts.forEach((post, index) => {
    const card = document.createElement("div");
    card.className = "post-card";
    card.innerHTML = `
      <div class="post-card-inner">
        <h3>${post.title}</h3>
        <p>${post.desc}</p>
        <small>${post.date}</small>
        ${currentUser && currentUser.role === "admin" ? `<button onclick="deletePost(${index})">Delete</button>` : ""}
      </div>
    `;
    container.appendChild(card);
  });
}

function addPost() {
  const title = document.getElementById("postTitle").value.trim();
  const desc = document.getElementById("postDesc").value.trim();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser || currentUser.role !== "admin") {
    alert("Only admin can publish posts.");
    return;
  }
  if (!title || !desc) {
    alert("Complete all fields");
    return;
  }

  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.unshift({ title, desc, date: new Date().toLocaleDateString() });
  localStorage.setItem("posts", JSON.stringify(posts));
  document.getElementById("postTitle").value = "";
  document.getElementById("postDesc").value = "";
  renderPosts();
}

function deletePost(index) {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.splice(index, 1);
  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();
}

function saveActivities() {
  localStorage.setItem("activities", JSON.stringify(activities));
}

function renderActivities() {
  const container = document.getElementById("scheduleContainer");
  container.innerHTML = "";
  activities.forEach((activity, index) => {
    const card = document.createElement("div");
    card.className = "schedule-card";
    card.innerHTML = `
      <div class="schedule-card-inner">
        <h3>${activity.title}</h3>
        <p>${activity.date}</p>
        <p>${activity.time}</p>
        <p>${activity.notes}</p>
        <button onclick="deleteActivity(${index})">Delete</button>
      </div>
    `;
    container.appendChild(card);
  });
}

let activities = JSON.parse(localStorage.getItem("activities")) || [];

function addActivity() {
  const title = document.getElementById("activityTitle").value.trim();
  const date = document.getElementById("activityDate").value;
  const time = document.getElementById("activityTime").value;
  const notes = document.getElementById("activityNotes").value.trim();

  if (!title || !date) {
    alert("Fill required fields");
    return;
  }

  activities.push({ title, date, time, notes });
  saveActivities();
  renderActivities();
  renderCalendar();
}

function deleteActivity(index) {
  activities.splice(index, 1);
  saveActivities();
  renderActivities();
  renderCalendar();
}

function renderChatUsers() {
  const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  chatUsers.innerHTML = "";

  const groupButton = document.createElement("button");
  groupButton.className = "chat-contact";
  groupButton.innerText = "Group Chat";
  groupButton.onclick = () => setChatTarget("group", "group");
  chatUsers.appendChild(groupButton);

  if (!currentUser) {
    const item = document.createElement("div");
    item.className = "chat-empty";
    item.innerText = "Login to see contacts.";
    chatUsers.appendChild(item);
    return;
  }

  const contacts = accounts.filter(acc => acc.username !== currentUser.username);
  if (currentUser.role === "admin") {
    contacts.forEach(contact => addChatContact(contact));
  } else {
    const adminAccount = accounts.find(acc => acc.role === "admin");
    if (adminAccount) {
      addChatContact(adminAccount);
    }
    contacts.filter(c => c.role === "member").forEach(contact => addChatContact(contact));
  }
}

function addChatContact(contact) {
  const button = document.createElement("button");
  button.className = "chat-contact";
  button.innerText = `${contact.firstName} ${contact.lastName} (${contact.role})`;
  button.onclick = () => setChatTarget(contact.username, "dm");
  chatUsers.appendChild(button);
}

function setChatTarget(target, type) {
  currentChat = { target, type };
  groupTab.classList.toggle("active", type === "group");
  chatHeader.innerText = type === "group" ? "Group Chat" : `Chat with ${target}`;
  renderMessages();
}

function sendMessage() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    alert("Login to send messages.");
    return;
  }

  const text = chatInput.value.trim();
  if (!text) {
    return;
  }

  const messages = JSON.parse(localStorage.getItem("messages")) || [];
  messages.push({
    from: currentUser.username,
    to: currentChat.type === "group" ? "group" : currentChat.target,
    type: currentChat.type,
    text,
    time: new Date().toLocaleTimeString()
  });
  localStorage.setItem("messages", JSON.stringify(messages));
  chatInput.value = "";
  renderMessages();
}

function renderMessages() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const messages = JSON.parse(localStorage.getItem("messages")) || [];
  chatMessages.innerHTML = "";

  if (!currentUser) {
    chatMessages.innerHTML = `<div class="chat-empty">Login to join the chat.</div>`;
    return;
  }

  const relevant = messages.filter(msg => {
    if (currentChat.type === "group") {
      return msg.type === "group";
    }
    return msg.type === "dm" && ((msg.from === currentUser.username && msg.to === currentChat.target) || (msg.from === currentChat.target && msg.to === currentUser.username));
  });

  if (relevant.length === 0) {
    chatMessages.innerHTML = `<div class="chat-empty">No messages yet.</div>`;
    return;
  }

  relevant.forEach(msg => {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${msg.from === currentUser.username ? "mine" : "other"}`;
    bubble.innerHTML = `<span class="sender">${msg.from}</span><p>${msg.text}</p><small>${msg.time}</small>`;
    chatMessages.appendChild(bubble);
  });
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

let currentDate = new Date();

function renderCalendar() {
  const calendarBody = document.getElementById("calendarBody");
  const calendarTitle = document.getElementById("calendarTitle");
  calendarBody.innerHTML = "";

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  calendarTitle.textContent = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  let date = 1;
  for (let i = 0; i < 6; i++) {
    const row = document.createElement("tr");
    for (let j = 0; j < 7; j++) {
      const cell = document.createElement("td");
      if (i === 0 && j < firstDay) {
        cell.textContent = "";
      } else if (date > lastDate) {
        cell.textContent = "";
      } else {
        cell.textContent = date;
        cell.classList.add("calendar-day");
        cell.onclick = () => showDayActivities(date);
        date++;
      }
      row.appendChild(cell);
    }
    calendarBody.appendChild(row);
  }
}

function prevMonth() {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
}

function nextMonth() {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
}

function showDayActivities(day) {
  const activities = JSON.parse(localStorage.getItem("activities")) || [];
  const selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();
  const dayActivities = activities.filter(act => new Date(act.date).toDateString() === selectedDate);

  alert(`Activities on ${selectedDate}:\n${dayActivities.map(act => `${act.time} - ${act.title}`).join('\n') || 'No activities'}`);
}

initializeData();
renderActivities();
renderCalendar();
updateUI();

// COUNTER ANIMATION
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
  counter.innerText = "0";

  const updateCounter = () => {
    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;
    const increment = target / 100;
    if (current < target) {
      counter.innerText = `${Math.ceil(current + increment)}`;
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
});
