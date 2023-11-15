function makeEvent(title, place, startTime, endTime, date, description) {
    let eventLi = document.createElement("li");

    let titleElement = document.createElement("h2");
    titleElement.textContent = title;
    eventLi.appendChild(titleElement);

    let placeElement = document.createElement("p");
    placeElement.textContent = place;
    placeElement.dataset.type = "place";
    eventLi.appendChild(placeElement);

    let dateAndTime = document.createElement("p");
    dateAndTime.textContent = startTime.value + "-" + endTime.value + " | " + date.value;
    dateAndTime.dataset.type = "time";
    eventLi.appendChild(dateAndTime);

    let descriptionElement = document.createElement("p");
    descriptionElement.textContent = description;
    descriptionElement.dataset.type = "desc";
    eventLi.appendChild(descriptionElement);

    addDeleteButton(eventLi, "Fjern event?");

    addToSortedByDate(eventLi, date, startTime, endTime);
    sortedByPostDate.splice(0, 0, eventLi);
    contentUl.prepend(eventLi);

}

function makeInterest(description) {
    let interestLi = document.createElement("li");
    interestLi.setAttribute("class", "content-box interest-box")

    let imgElement = document.createElement("img");
    imgElement.setAttribute("class", "interestImg")
    // start of stolen code: https://stackoverflow.com/questions/63880776/how-to-display-an-image-which-i-inputted
    if (imgSelector.files && imgSelector.files[0]) {
        var reader = new FileReader();
    
        reader.onload = function (e) {
            imgElement.setAttribute('src', e.target.result);
        };
        reader.readAsDataURL(imgSelector.files[0]);
    }
    //end of stolen code
    interestLi.appendChild(imgElement);

    let descriptionElement = document.createElement("h2");
    descriptionElement.setAttribute("class", "rightMargin")
    descriptionElement.textContent = description;
    interestLi.appendChild(descriptionElement);

    let applicants = document.createElement("p");
    applicants.setAttribute("class", "rightMargin")
    interestLi.appendChild(applicants);

    let applyButton = document.createElement("button");
    applyButton.textContent = "JA";
    applyButton.setAttribute("class", "applyButton");
    applyButton.setAttribute("title", "Meld deg på")
    applyButton.addEventListener("click", () => {
        let name = window.prompt("Hvem er du?");
        if (applicants.textContent === "") {
            applicants.textContent = name;
        } else {
            applicants.textContent += ", " + name;
        }
    })
    interestLi.appendChild(applyButton);
    
    addDeleteButton(interestLi, "Fjern interesse?");
    
    sortedByPostDate.splice(0, 0, interestLi);
    contentUl.prepend(interestLi);
    return interestLi
}

function addDeleteButton(parent, text) {
    let deleteButton = document.createElement("button");
    deleteButton.addEventListener("click", () => {
        if (confirm(text)) {
            contentUl.removeChild(parent);
            for (i in sortedByDate) {
                if (sortedByDate[i][0] === parent) {
                    sortedByDate.splice(i, 1);
                }
            }
            for (i in sortedByPostDate) {
                if (sortedByPostDate[i] === parent) {
                    sortedByPostDate.splice(i, 1);
                }
            }
        }
    })
    deleteButton.textContent = "X"
    deleteButton.setAttribute("class", "deleteButton")
    deleteButton.setAttribute("title", "Slett oppslag")
    parent.appendChild(deleteButton);

}

function addToSortedByDate(element, date, startTime, endTime) {
    const tup = [element, date.valueAsNumber, startTime.valueAsNumber, endTime.valueAsNumber];
    let l = sortedByDate.length;
    if (l === 0) {
        sortedByDate.push(tup);
    } else {
        for (i in sortedByDate) {
            if (tup[1] > sortedByDate[i][1]) {
                continue;
            } 
            if (tup[1] === sortedByDate[i][1]) {
                if (tup[2] > sortedByDate[i][2]) {
                    continue;
                }
              if (tup[2] === sortedByDate[i][2]) {
                    if (tup[3] > sortedByDate[i][3]) {
                        continue;
                    }
                }
            }

            if (i == 0) {
                sortedByDate.unshift(tup);
            } else {
                sortedByDate.splice(i, 0, tup);
            }
            break;
        }

        if (l === sortedByDate.length) {
            sortedByDate.push(tup);
        } 
    }
}

function clearContent() {
    let elements = contentUl.childNodes;
    while(elements.length > 0) {
        elements[0].parentNode.removeChild(elements[0]);
    }
}

// function initialize() {
//     if (dateSelector === null) {
//         interest0 = makeInterest("text");
//         imgChild = interest0.children[0]
//         imgChild.src = "img/2.png"
        

//     } else {
//         //initialize events
//     }
// }



let sortedByPostDate = [];
let sortedByDate = [];


const contentUl = document.querySelector("#content");
const constructorDiv = document.querySelector("#constructor");
const descriptionInput = document.querySelector("#descriptionInput");

const imgSelector = document.querySelector("#img");

const titleInput = document.querySelector("#titleInput");
const placeInput = document.querySelector("#placeInput");
const startTimeSelector = document.querySelector("#startTime");
const endTimeSelector = document.querySelector("#endTime");
const dateSelector = document.querySelector("#date");


constructorDiv.style.display = "none";  // TODO: Should be in CSS-file instead. Has been done in events at least
let show = false;  // NOTE: Could just check display instead


const openConstructorButton = document.querySelector("#openConstructor");  
openConstructorButton.addEventListener("click", () => {  // NOTE: And technically, you will never be able to press the button to remove it. Added an element in the background in events so that when you click the dark back, it would close the screen
    if (show) {
        constructorDiv.style.display = "none";
        show = false;
    } else {
        constructorDiv.style.display = "block";
        show = true;
    }
})

const constructButton = document.querySelector("#constructButton");
constructButton.addEventListener("click", () => {
    if (dateSelector === null) {
        makeInterest(descriptionInput.value);
        imgSelector.value = null;
        
    } else {
        console.log(dateSelector.value)
        makeEvent(
            titleInput.value,
            placeInput.value,
            startTimeSelector,
            endTimeSelector,
            dateSelector,
            descriptionInput.value
            )
        titleInput.value = "";
        placeInput.value = "";
        startTimeSelector.value = "00:00";
        endTimeSelector.value = "00:00";
        dateSelector.value = "0000-00-00";
    }
    show = false;
    descriptionInput.value = "";
    constructorDiv.style.display = "none";
})

const postDateSortButton = document.querySelector("#postDateSort")
postDateSortButton.addEventListener("click", () => {
    clearContent();
    for(element of sortedByPostDate) {
        contentUl.appendChild(element);
    }
})

const postDateSortReversButton = document.querySelector("#postDateSortReverse");
postDateSortReversButton.addEventListener("click", () => {
    clearContent();
    for (let i = sortedByPostDate.length - 1; i > -1; i--) {
        contentUl.appendChild(sortedByPostDate[i]);        
    }
})

if (dateSelector === null){
    const dateSortButton = document.querySelector("#dateSort");
    dateSortButton.addEventListener("click", () => {
        clearContent();
        for(element of sortedByDate) {
            contentUl.appendChild(element[0]);
        }
    })
    
    const dateSortReversButton = document.querySelector("#dateSortRevers");
    dateSortReversButton.addEventListener("click", () => {
        clearContent();
        for (let i = sortedByDate.length - 1; i > -1; i--) {
            contentUl.appendChild(sortedByDate[i][0]);        
        }
    })
}

initialize();

