function getPosts() {
  let posts = sessionStorage.getItem("posts");
  if (posts) {
    try {
      return JSON.parse(posts);
    } catch (e) {
      return [];
    }
  } else {
    return [];
  }
}

function addPost(fname, message) {
  let posts = getPosts();
  let obj = {};
  obj["fname"] = fname;
  obj["message"] = message;
  posts.push(obj);
  sessionStorage.setItem("posts", JSON.stringify(posts));
  displayPost(posts.length - 1);
}

function displayPost(i) {
  let posts = getPosts();

  let newPostBox = document.createElement("div");
  document.getElementById("post-boxes").appendChild(newPostBox);

  let newNameElement = document.createElement("h1");
  newNameElement.textContent = posts[i].fname;

  let newMessageElement = document.createElement("p");
  newMessageElement.textContent = posts[i].message;

  newPostBox.appendChild(newNameElement);
  newPostBox.appendChild(newMessageElement);
}

function displayAllPosts() {
  let posts = getPosts();
  for (i = 0; i < posts.length; i++) {
    displayPost(i);
  }
}

function main(form) {
  var fname = form.querySelector("#fname").value;
  var message = form.querySelector("#message").value;

  addPost(fname, message);
}

displayAllPosts();
