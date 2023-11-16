//Finner knappen, scroller oppover når den trykkes på
// lærte her! https://www.w3schools.com/howto/howto_js_scroll_to_top.asp

scrollToTopButton = document.getElementById("scroll-to-top");

scrollToTopButton.addEventListener("click", function () {
  document.body.scrollTop = 0; //Safari
  document.documentElement.scrollTop = 0; //Chrome, Firefox, IE, Opera
});

//Knappen synes kun når man har scrollet til bunnen av siden/contentet (dyttes alltid ned selv etter nytt content)
window.addEventListener("scroll", function () {
  let main = document.querySelector("main");

  if (window.innerHeight + window.scrollY >= main.offsetHeight) {
    scrollToTopButton.style.display = "block";
  } else {
    scrollToTopButton.style.display = "none";
  }
});
