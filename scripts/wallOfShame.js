let defaultSort = [];
let reverseSort = [];
let usernames = ["Adrian", "Artemis", "Pernille", "Ragnhild", "Vebjørn"];
let postUser = "";
let postTitle = "";
let postContent = "";

function onClickController() {
  // gets called when "new post button" is clicked
  // calls newPost() to display writing area for new post
}

function newPostWriter() {
  let writerContainer = document.getElementById("writerContainer");
  let form = document.createElement("form");
  form.setAttribute("action", "javascript:createPost()");

  let div = document.createElement("div");
  div.setAttribute("class", "announcement");
  div.setAttribute("id", "postWriter");
  
  let user = document.createElement("select");
  user.setAttribute("id", "dropdown");
  user.setAttribute("name", "userField");

  let label = document.createElement("label");
  label.setAttribute("for", "dropdown");
  label.innerHTML = "Velg Bruker";
  user.setAttribute("id", "userDropdown");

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
  postButton.innerHTML = "publiser";
  postButton.setAttribute("type", "submit");
  postButton.setAttribute("value", "submit");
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

function createPost() {
  var button = document.getElementById("postButton");
  let formUser = button.form.userField.value;
  let formTitle = button.form.titleField.value;
  let formText = button.form.textField.value;

  let div = document.createElement("div");
  document.getElementById("postWriter").remove();

  let img = document.createElement("img");
  img.setAttribute("src", "img/users/" + formUser + ".png");
  img.setAttribute("alt", "profilbilde");
  console.log("img/" + formUser + ".png");

  let title = document.createElement("h2");
  title.innerHTML = formTitle;

  let timeStamp = document.createElement("p");
  timeStamp.innerHTML = new Date().toLocaleDateString("no-NO");
  //fiks slik at timestamp funker
  let textBody = document.createElement("p");
  textBody.innerHTML = formText;

  div.setAttribute("class", "announcement");
  div.appendChild(img);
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
