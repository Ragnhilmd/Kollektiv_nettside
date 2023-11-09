let defaultSort = [];
let reverseSort = [];
let usernames = ["Adrian", "Artemis", "Pernille", "Ragnhild", "Vebjørn"];
let postUser = "";
let postTitle = "";
let postContent = "";

function initialize() {
  console.log("blabla");
  createPost(
    false,
    "Ragnhild",
    "Feststøy",
    "Kan de som har fest nå være så snill å dempe seg? Har ei insperaøving tidlig i morgen og trenger å sove."
  );
  createPost(
    false, 
    "Vebjørn", 
    "Vasking", 
    "Hvem sin tur er det til å vaske badet denne uka? Begynner å se ganske ekkelt ut der....");
  createPost(
    false, 
    "Adrian", 
    "Oppvask", 
    "Kan den som har latt skitne kopper ligge i vasken vaske opp eter seg og sette dem unna?");
}

function newPostWriter() {
  let writerContainer = document.getElementById("writerContainer");
  let form = document.createElement("form");
  form.setAttribute("action", "javascript:createPost('true', '1', '2', '3')");
  form.setAttribute("id", "form");

  let div = document.createElement("div");
  div.setAttribute("class", "announcement");
  div.setAttribute("id", "postWriter");

  let user = document.createElement("select");
  user.setAttribute("id", "userDropdown");
  user.setAttribute("name", "userField");

  let label = document.createElement("label");
  label.setAttribute("for", "userDropdown");
  label.innerHTML = "Velg Bruker";

  for (let i = 0; i < usernames.length; i++) {
    let option = document.createElement("option");
    option.setAttribute("value", usernames[i]);
    option.innerHTML = usernames[i];
    user.appendChild(option);
  }

  let title = document.createElement("input");
  title.type = "text";
  title.setAttribute("id", "postTitle");
  title.setAttribute("name", "titleField");

  let text = document.createElement("input");
  text.type = "text";
  text.setAttribute("id", "postContent");
  text.setAttribute("name", "textField");

  let postButton = document.createElement("input");
  postButton.innerHTML = "Publiser";
  postButton.setAttribute("type", "submit");
  //postButton.setAttribute("value", "submit");
  postButton.setAttribute("id", "postButton");

  div.appendChild(user);
  div.appendChild(title);
  div.appendChild(text);
  div.appendChild(postButton);
  form.appendChild(label);
  form.appendChild(user);
  form.appendChild(title);
  form.appendChild(text);
  form.appendChild(postButton);
  div.appendChild(form);
  div.appendChild(label);
  writerContainer.appendChild(div);

  // moves existing posts down
  // displays writing area for new post
  // validates all fields
  // dropdown menu to decide who is posting
  // textfield for title
  // textarea for post content
}

function createPost(setting, value1, value2, value3) {
  let formUser;
  let formTitle;
  let formText;

  if (setting) {
    var button = document.getElementById("postButton");
    formUser = button.form.userField.value;
    formTitle = button.form.titleField.value;
    formText = button.form.textField.value;

    document.getElementById("postWriter").remove();
  } else {
    formUser = value1;
    formTitle = value2;
    formText = value3;
  }

  let div = document.createElement("div");

  let img = document.createElement("img");
  img.setAttribute("src", "img/users/" + formUser + ".png");
  img.setAttribute("alt", "profilbilde");
  console.log("img/" + formUser + ".png");

  let nameDisplay = document.createElement("h4");
  nameDisplay.innerHTML = formUser;

  let title = document.createElement("h2");
  title.innerHTML = formTitle;

  let timeStamp = document.createElement("p");
  timeStamp.innerHTML = new Date().toLocaleDateString("no-NO");
  //fiks slik at timestamp funker
  let textBody = document.createElement("p");
  textBody.innerHTML = formText;

  div.setAttribute("class", "announcement");
  div.appendChild(img);
  div.appendChild(nameDisplay);
  div.appendChild(title);
  div.appendChild(timeStamp);
  div.appendChild(textBody);
  defaultSort.unshift(div);
  reverseSort.push(div);
  postDisplayer("time");

  // creates a new post
  // (put together elements needed + parametes from newPostWriter)
}

function postDisplayer(order) {
  let postContainer = document.getElementById("postContainer");
  if (order == "time") {
    while (postContainer.firstChild) {
      postContainer.firstChild.remove();
    }
    for (let i = 0; i < defaultSort.length; i++) {
      postContainer.appendChild(defaultSort[i]);
    }
  } else if (order == "reverse") {
    while (postContainer.firstChild) {
      postContainer.firstChild.remove();
    }
    for (let i = 0; i < reverseSort.length; i++) {
      postContainer.appendChild(reverseSort[i]);
    }
  }
}
