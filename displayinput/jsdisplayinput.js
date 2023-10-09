window.onload = function () {
  function displayUserInput(event) {
    event.preventDefault();
    var message = document.getElementById("message").value;
    var name = document.getElementById("name").value;

    if (message && name) {
      document.getElementById("display-message").textContent = message;
      document.getElementById("display-name").textContent = name;
    }
  }

  var messageInput = document.getElementById("message");
  var nameInput = document.getElementById("name");

  messageInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter" || event.key === "Return") {
      displayUserInput(event);
    }
  });

  nameInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter" || event.key === "Return") {
      displayUserInput(event);
    }
  });
};
