function houseworktable(k) {
  let tableContent = ``;
  let theader = `<th></th>`;
  let tbody = ``;

  for (let day of weekdays) {
    theader += `<th class="day">${day}</th>`;
  }

  for (let i = 0; i < persons.length; i++) {
    let personsIndex = i % persons.length;
    tbody += `<tr>`;
    tbody += `<td class="person">${persons[personsIndex]}</td>`;

    for (let j = i; j < worktypes.length + i; j++) {
      tbody += `<td class="work ${persons[personsIndex]}">${
        worktypes[(j + k) % worktypes.length] //distributerer arbeid jevnt vha modulus, skifter arbeidet basert på person(j=i) og uke (k)
      }</td>`;
    }
  }

  tbody += `</tr>`;

  tableContent += theader + tbody;

  let tableElement = document.getElementById("houseworktable");
  tableElement.innerHTML = tableContent;

  attachEventListeners();
}

function attachEventListeners() {
  let tdElements = document.getElementsByClassName("work");
  for (let i = 0; i < tdElements.length; i++) {
    tdElements[i].addEventListener("click", function () {
      this.classList.toggle("visible");
    });
  }
}

function getWeekAndDay() {
  const currentDate = new Date();
  const startDate = new Date(currentDate.getFullYear(), 0, 1); //set the first day of the year we are currently in as day nr 1 (january first)
  const days = Math.floor((currentDate - startDate) / (24 * 60 * 60 * 1000)); //find number of days. use milliseconds in a day to convert to days
  const weekNumber = Math.ceil(days / 7); //divide days by 7 to find week
  return weekNumber;
}

//https://www.geeksforgeeks.org/calculate-current-week-number-in-javascript/

function updateH2(week_number) {
  const h2 = document.querySelector("h2");
  h2.innerText = "Uke " + week_number;
}

function getKValue(week_number) {
  return (week_number - 1) % worktypes.length;
}

const weekdays = ["Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag"];

const persons = ["Artemis", "Vebjørn", "Ragnhild", "Adrian", "Pernille"];

const worktypes = [
  "Støvsuge",
  "Vaske badet",
  "Resirkulering",
  "Vaske kjøkkenet",
  "Kjøpe husholdningsprodukter",
];

let week_number = getWeekAndDay();

let kValue = getKValue(week_number);
houseworktable(kValue);
updateH2(week_number);
