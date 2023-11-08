function makeEvent(title, place, startTime, endTime, date, description) {
    let eventLi = document.createElement("li")

    let titleElement = document.createElement("h2")
    titleElement.textContent = title
    eventLi.appendChild(titleElement)

    let placeElement = document.createElement("p")
    placeElement.textContent = place
    placeElement.dataset.type = "place"
    eventLi.appendChild(placeElement)

    let dateAndTime = document.createElement("p")
    dateAndTime.textContent = startTime + "-" + endTime + " | " + date
    dateAndTime.dataset.type = "time"
    eventLi.appendChild(dateAndTime)

    let descriptionElement = document.createElement("p")
    descriptionElement.textContent = description
    descriptionElement.dataset.type = "desc"
    eventLi.appendChild(descriptionElement)

    //TODO: put in sorted lists
    listUl.appendChild(eventLi)
}

function makeInterest(description) {
    let interestLi = document.createElement("li")
    
    let descriptionElement = document.createElement("p")
    descriptionElement.textContent = description
    interestLi.appendChild(descriptionElement)

    let imgElement = document.createElement("img")
    imgElement.width = "100" //TODO: change to something that is not placeholder 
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

    let applicants = document.createElement("p");
    interestLi.appendChild(applicants);

    let applyButton = document.createElement("button");
    applyButton.textContent = "apply"
    applyButton.addEventListener("click", () => {
        let name = window.prompt("who are you");
        if (applicants.textContent === "") {
            applicants.textContent = name
        } else {
            applicants.textContent += ", " + name
        }
    })
    interestLi.appendChild(applyButton);

    //TODO: put in sorted lists
    listUl.appendChild(interestLi);
}

sortedByPostDate = [];
sortedByPostDateReversed = [];
sortedByDate = [];
sortedByDateReversed = [];


const listUl = document.querySelector("#list")  // NOTE: I think #content or something else would be a better name
const constructorDiv = document.querySelector("#constructor");
const descriptionInput = document.querySelector("#descriptionInput");

const imgSelector = document.querySelector("#img");

const titleInput = document.querySelector("#titleInput");
const placeInput = document.querySelector("#placeInput");
const startTimeSelector = document.querySelector("#startTime");
const endTimeSelector = document.querySelector("#endTime")
const dateSelector = document.querySelector("#date");

constructorDiv.style.display = "none"  // TODO: Should be in CSS-file instead. Has been done in events at least
let show = false  // NOTE: Could just check display instead

const makeConstructorVisibleButton = document.querySelector("#makeConstructorVisible");  // NOTE: I think #openConstructor would be better?
makeConstructorVisibleButton.addEventListener("click", () => {  // NOTE: And technically, you will never be able to press the button to remove it. Added an element in the background in events so that when you click the dark back, it would close the screen
    if (show) {
        constructorDiv.style.display = "none"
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
        makeEvent(
            titleInput.value,
            placeInput.value,
            startTimeSelector.value,
            endTimeSelector.value,
            dateSelector.value,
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
