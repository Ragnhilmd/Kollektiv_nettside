window.addEventListener("scroll", function () {
  let buttons = document.getElementsByClassName("hidebtn");
  let maxScrollTop = (20 / 100) * window.innerHeight;

  for (let i = 0; i < buttons.length; i++) {
    let button = buttons[i];
    let form = document.getElementById("form");

    if (form != null) {
      let formStyle = getComputedStyle(form);
      if (formStyle.display != "none") {
        break;
      }
    }

    if (
      document.body.scrollTop > maxScrollTop ||
      document.documentElement.scrollTop > maxScrollTop
    ) {
      button.style.display = "none";
    } else {
      button.style.display = "block";
    }
  }
});
