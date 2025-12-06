
function loadData() {
  const type = document.getElementById("dataSelect").value;
  const userList = document.getElementById("userList");
  const postList = document.getElementById("postList");
  userList.innerHTML = "";
  postList.innerHTML = "";

  let url = `https://jsonplaceholder.typicode.com/${type}`;

  fetch(url)
    .then(res => {
      if(!res.ok) throw new Error("Ошибка сети");
      return res.json();
    })
    .then(data => {
      if(type === "users") {
        data.forEach(user => {
          const div = document.createElement("div");
          div.textContent = `${user.id}. ${user.name} (${user.email})`;
          userList.appendChild(div);
        });
      } else if(type === "posts") {
        data.forEach(post => {
          const div = document.createElement("div");
          div.textContent = `${post.id}. ${post.title}`;
          postList.appendChild(div);
        });
      }
    })
    .catch(err => alert("Ошибка загрузки: " + err));
}


let ws = new WebSocket("ws://localhost:8080");
const chatMessages = document.getElementById("chatMessages");

ws.onmessage = (event) => {
  const div = document.createElement("div");
  div.textContent = event.data;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
};

ws.onerror = (err) => {
  console.error("WebSocket ошибка:", err);
};

function sendMessage() {
  const input = document.getElementById("chatInput");
  if(ws.readyState === WebSocket.OPEN && input.value.trim()) {
    ws.send(input.value);
    input.value = "";
  }
}


const sseMessages = document.getElementById("sseMessages");
const evtSource = new EventSource("http://localhost:3000/sse");

evtSource.onmessage = (event) => {
  const div = document.createElement("div");
  div.textContent = event.data;
  sseMessages.appendChild(div);
  sseMessages.scrollTop = sseMessages.scrollHeight;
};

evtSource.onerror = (err) => {
  console.error("SSE ошибка:", err);
};

