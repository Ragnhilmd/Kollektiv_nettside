function houseworktable() {
  let weekdays = [
    "Mandag",
    "Tirsdag",
    "Onsdag",
    "Torsdag",
    "Fredag",
    "Lørdag",
    "Søndag",
  ];

  let persons = ["Artemis", "Vebjørn", "Ragnhild", "Adrian", "Pernille"];

  let worktypes = [
    "Støvsuge",
    "Vaske gulvet",
    "Vaske badet",
    "Vanne planter",
    "Resirkulering",
    "Vaske kjøkkenet",
    "Kjøpe husholdningsprodukter",
  ];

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
      tbody += `<td class="work">${worktypes[j % worktypes.length]}</td>`;
    }
    tbody += `</tr>`;
  }

  tableContent += theader + tbody;

  let tableElement = document.getElementById("houseworktable");
  tableElement.innerHTML = tableContent;
}

houseworktable();
