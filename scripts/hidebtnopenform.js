document.querySelector("#testbutton").addEventListener("click", function () {
  for (let i = 0; i < buttons.length; i++) {
    let button = buttons[i];
    button.style.display = "none";
  }
  var postButton = document.getElementById("postButton");
  if (postButton) {
    postButton.addEventListener("click", function () {
      for (let i = 0; i < buttons.length; i++) {
        let button = buttons[i];
        button.style.display = "block";
      }
    });
  }
});

let buttons = document.getElementsByClassName("hidebtn");
