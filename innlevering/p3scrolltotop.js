scrollToTopButton = document.getElementById("scroll-to-top");

scrollToTopButton.addEventListener("click", function () {
  document.body.scrollTop = 0; //Safari
  document.documentElement.scrollTop = 0; //Chrome, Firefox, IE, Opera
});

//https://www.w3schools.com/howto/howto_js_scroll_to_top.asp

window.addEventListener("scroll", function () {
  //console.log("1", window.innerHeight + window.scrollY);
  //console.log("2", document.body.offsetHeight);
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
    scrollToTopButton.style.display = "block";
  } else {
    scrollToTopButton.style.display = "none";
  }
});
