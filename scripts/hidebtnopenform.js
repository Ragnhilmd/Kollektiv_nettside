//skjuler øverste knappene når man skal lage nytt innlegg (trykker på testbutton)
//viser de igjen når man poster et innlegg (trykker på postbutton)
document.querySelector("#testbutton").addEventListener("click", function () {
  let buttons = document.getElementsByClassName("hidebtn");
  for (let i = 0; i < buttons.length; i++) {
    let button = buttons[i];
    button.style.display = "none";
  }
  let postButton = document.getElementById("postButton");
  if (postButton) {
    postButton.addEventListener("click", function () {
      for (let i = 0; i < buttons.length; i++) {
        let button = buttons[i];
        button.style.display = "block";
      }
    });
  }
});
