function houseworktable() {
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
        worktypes[j % worktypes.length]
      }</td>`;
    }
    tbody += `</tr>`;
  }

  tableContent += theader + tbody;

  let tableElement = document.getElementById("houseworktable");
  tableElement.innerHTML = tableContent;

  attachEventListeners(persons);
}

let weekdays = ["Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag"]; //kan legge til lørdag og søndag

let persons = ["Artemis", "Vebjørn", "Ragnhild", "Adrian", "Pernille"];

let worktypes = [
  "Støvsuge",
  "Vaske badet",
  "Resirkulering",
  "Vaske kjøkkenet",
  "Kjøpe husholdningsprodukter",
];

//Kan legge til "vaske gulvet" og "vanne planter"

houseworktable();

function attachEventListeners(persons) {
  let tdElements = document.getElementsByClassName("work");
  for (let i = 0; i < tdElements.length; i++) {
    tdElements[i].addEventListener("click", function () {
      this.classList.toggle("visible");
    });
  }
}
