function goHome() {
  window.location.href = "index.html";
}

function findHeaderMakeH1() {
  const headerElement = document.querySelector("header");
  const h1Element = document.createElement("h1");
  headerElement.appendChild(h1Element);
  let title = document.title;
  h1Element.innerText = title;
  h1Element.addEventListener("click", goHome);
}

window.onload = findHeaderMakeH1;
