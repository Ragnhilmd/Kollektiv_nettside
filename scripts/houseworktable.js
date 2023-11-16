//lager en husarbeidsukestabell
function houseworktable(k) {
  let tableContent = ``;
  let theader = `<th></th>`;
  let tbody = ``;

  for (let l = 0; l < weekdays.length; l++) {
    theader += `<th class="day">${weekdays[l]} ${weekDates[l]}</th>`;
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

// bytter mellom å ha klassen visible når en celle i tabellen blir trykket på (endrer utseende)
function attachEventListeners() {
  let tdElements = document.getElementsByClassName("work");
  for (let i = 0; i < tdElements.length; i++) {
    tdElements[i].addEventListener("click", function () {
      this.classList.toggle("visible");
    });
  }
}

//henter ukenr
// Lært her! https://www.geeksforgeeks.org/calculate-current-week-number-in-javascript/
function getWeekNumber() {
  const startDate = new Date(currentDate.getFullYear(), 0, 1); //set the first day of the year we are currently in as day nr 1 (january first)
  const days = Math.floor((currentDate - startDate) / (24 * 60 * 60 * 1000)); //find number of days. use milliseconds in a day to convert to days
  const weekNumber = Math.ceil(days / 7); //divide days by 7 to find week
  return weekNumber;
}

//henter datoer for man-fre i inneværende uke
function getWeekDates() {
  const firstDateOfWeek = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate() - currentDate.getDay()
  );
  const fifthDateOfWeek = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate() + (5 - currentDate.getDay())
  );

  const weekDates = [];
  let date = firstDateOfWeek;
  while (date <= fifthDateOfWeek) {
    weekDates.push(date.toLocaleDateString());
    date = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  }

  return weekDates;
}

//oppdaterer h2 basert på ukenr
function updateH2(week_number) {
  const h2 = document.querySelector("h2");
  h2.innerText = "Uke " + week_number;
}

//bestemmer k basert på ukenr
function getKValue(week_number) {
  return (week_number - 1) % worktypes.length;
}

//lager ny layout/design ved mindre viewports
function newTableLayout() {
  if (document.querySelector(".tdContainer")) {
    return;
  } else {
    if (window.innerWidth < 990) {
      let rows = document.querySelectorAll("tr");
      rows.forEach(function (row) {
        let workCells = row.querySelectorAll(".work");

        //looper gjennom og legger til en div for å wrappe rundt gammel td og ny td
        workCells.forEach(function (cell, index) {
          let tdContainer = document.createElement("div");
          tdContainer.setAttribute("class", "tdContainer");

          let newTd = document.createElement("td");
          newTd.setAttribute("class", "newTd");
          newTd.innerText = `${weekdays[index % weekdays.length]} ${
            weekDates[index % weekDates.length]
          }`;

          tdContainer.appendChild(newTd);
          tdContainer.appendChild(cell);

          row.appendChild(tdContainer);
        });
      });
    }
  }
}

//kjører hver gang vinduet endrer strs. Sjekker hvilket design som skal brukes avhengig av dette
function handleResize() {
  if (window.innerWidth >= 990) {
    let tdContainers = document.querySelectorAll(".tdContainer");

    tdContainers.forEach(function (tdContainer) {
      let row = tdContainer.parentNode;
      let cell = tdContainer.querySelector(".work");

      row.removeChild(tdContainer);
      row.appendChild(cell);
    });
  } else {
    newTableLayout();
  }
}

//definerer lister jeg kommer til å loope gjennom
const weekdays = ["Man", "Tir", "Ons", "Tors", "Fre"];

const persons = ["Artemis", "Vebjørn", "Ragnhild", "Adrian", "Pernille"];

const worktypes = [
  "Støvsuge",
  "Vaske badet",
  "Resirkulering",
  "Vaske kjøkkenet",
  "Kjøpe husholdningsprodukter",
];

//kjører alt som trengs å kjøre ved start
const currentDate = new Date();
const weekDates = getWeekDates();

let week_number = getWeekNumber();

let kValue = getKValue(week_number);
houseworktable(kValue);
updateH2(week_number);

window.addEventListener("DOMContentLoaded", handleResize);
window.addEventListener("resize", handleResize);

//Stryker ut noen celler/arbeidsoppgaver ved start up
document.querySelectorAll("td.work.Artemis")[3].classList.add("visible");
document.querySelectorAll("td.work.Vebjørn")[1].classList.add("visible");
document.querySelectorAll("td.work.Ragnhild")[0].classList.add("visible");
document.querySelectorAll("td.work.Adrian")[2].classList.add("visible");
document.querySelectorAll("td.work.Pernille")[4].classList.add("visible");
