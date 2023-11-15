scrollToTopButton = document.getElementById("scroll-to-top");

scrollToTopButton.addEventListener("click", function () {
  document.body.scrollTop = 0; //Safari
  document.documentElement.scrollTop = 0; //Chrome, Firefox, IE, Opera
});

//https://www.w3schools.com/howto/howto_js_scroll_to_top.asp

window.addEventListener("scroll", function () {
  let main = document.querySelector("main");

  if (window.innerHeight + window.scrollY >= main.offsetHeight) {
    scrollToTopButton.style.display = "block";
  } else {
    scrollToTopButton.style.display = "none";
  }
});

// window.addEventListener("scroll", function () {
//   let containerDynamicContent = document.getElementById(
//     "container-dynamic-content"
//   );
//   let main = document.querySelector("main");
//   console.log(main.offsetHeight);

//   if (containerDynamicContent != null) {
//     if (
//       window.innerHeight + window.scrollY >=
//       containerDynamicContent.offsetHeight
//     ) {
//       scrollToTopButton.style.display = "block";
//     } else {
//       scrollToTopButton.style.display = "none";
//     }
//   } else {
//     if (window.innerHeight + window.scrollY >= main.offsetHeight) {
//       scrollToTopButton.style.display = "block";
//     } else {
//       scrollToTopButton.style.display = "none";
//     }
//   }
// });
