// window.onscroll = function () {
//   const scrollContainer = document.querySelector(".scroll-container");
//   const scrollContentHeight = document.querySelector(
//     ".scrollable-elements"
//   ).clientHeight;

//   // Set the fixed height as a percentage of the viewport height
//   const fixedScrollContainerHeight = 50; // Replace with your desired percentage value

//   const maxScrollTop =
//     scrollContentHeight -
//     (fixedScrollContainerHeight / 100) * window.innerHeight;

//   if (scrollContainer.scrollTop > maxScrollTop) {
//     scrollContainer.scrollTop = maxScrollTop;
//   }
// };

const scrollableDiv = document.querySelector(".scroll-container");

scrollableDiv.addEventListener("scroll", function () {
  console.log("hei");
  var contentAbove = document.querySelector("#testbutton");
  var contentAboveHeight = contentAbove.offsetHeight;
  console.log(contentAboveHeight);
  console.log(contentAbove);

  if (scrollableDiv.scrollTop > contentAboveHeight) {
    scrollableDiv.scrollTop = contentAboveHeight;
  }
});
