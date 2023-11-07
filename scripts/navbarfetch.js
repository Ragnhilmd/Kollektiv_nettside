async function getHTML(path) {
  const response = await fetch(path);
  const data = await response.text();
  return data;
}

async function loadNavbar() {
const navbarhtml = await getHTML("navbar.html");
  console.log(navbarhtml);
  const navbar = document.getElementById("navbar");
  navbar.innerHTML = navbarhtml;
}

loadNavbar();
 

