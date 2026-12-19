const form = document.querySelector("form");
const body = document.querySelector("body");

function getcookie(name) {
  const cookies = document.cookie.split("; ");
  for (let cookie of cookies) {
    const [key, value] = cookie.split("=");
    if (key === name) return value;
  }

  return null;
}

function start() {
  const color = getcookie("fontcolor");
  const size = getcookie("fontsize");

  if (color && size) {
    document.querySelector("#fontsize").value = size;
    document.querySelector("#fontcolor").value = color;
    body.style.fontSize = `${size}px`;
    body.style.color = color;
  }
  return;
}


function saveData(fontsize, fontcolor) {
  body.style.fontSize = `${fontsize}px`;
  body.style.color = fontcolor;
  saveCookie(fontsize, fontcolor);
}


function saveCookie(fontsize, fontcolor) {
  document.cookie = `fontcolor=${fontcolor}; max-age=31536000; path=/;`;
  document.cookie = `fontsize=${fontsize};  max-age=31536000; path=/;`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const size = document.querySelector("#fontsize").value;
  const color = document.querySelector("#fontcolor").value;
  console.log(color, size);
  saveData(size, color);

})

start();