// function changeH1() {
//   const h1Element = document.querySelector("h1");
//   let title = document.title;
//   h1Element.innerText = title;
// }

// function goHome() {
//   window.location.href = "index.html";
// }

// function findH1() {
//   const h1Element = document.querySelector("h1");
//   console.log(h1Element);
//   h1Element.addEventListener("click", goHome);
// }

// window.onload = changeH1;
// document.addEventListener("DOMContentLoaded", findH1);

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
