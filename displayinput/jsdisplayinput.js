function displayUserInput() {
  var message = document.getElementById("message").value;
  var name = document.getElementById("name").value;
  document.getElementById("display-message").textContent = message;
  document.getElementById("display-name").textContent = name;
}
