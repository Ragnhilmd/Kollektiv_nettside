function makeEvent(title, description, date, startTime, endTime) {
    let evenetLi = document.createElement("li")

    let titleElement = document.createElement("h2")
    titleElement.textContent = title
    evenetLi.appendChild(titleElement)

    let dateAndTime = document.createElement("p")
    dateAndTime.textContent = startTime + "-" + endTime + " | " + date
    evenetLi.appendChild(dateAndTime)

    let descriptionElement = document.createElement("p")
    descriptionElement.textContent = description
    evenetLi.appendChild(descriptionElement)

    //TODO: put in sorted lists
    listUl.appendChild(evenetLi)
}

function makeInterest(description) {
    let interestLi = document.createElement("li")
    
    let descriptionElement = document.createElement("p")
    descriptionElement.textContent = description
    interestLi.appendChild(descriptionElement)

    let imgElement = document.createElement("img")
    imgElement.width = "100" //TODO: chang to somting that is not placeholder 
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

    let aplicants = document.createElement("p");
    interestLi.appendChild(aplicants);

    let applyButton = document.createElement("button");
    applyButton.textContent = "apply"
    applyButton.addEventListener("click", () => {
        let name = window.prompt("who are you");
        if (aplicants.textContent === "") {
            aplicants.textContent = name
        } else {
            aplicants.textContent += ", " + name
        }
    })
    interestLi.appendChild(applyButton);

    //TODO: put in sorted lists
    listUl.appendChild(interestLi)
}

sortedByPostDate = [];
sortedByPostDateReversed = [];
sortedByDate = [];
sortedByDateReversed = [];



const titleField = document.querySelector("#title");
const descriptionField = document.querySelector("#description");
const dateSelector = document.querySelector("#date");
const imgSelector = document.querySelector("#img");
const startTimeSelector = document.querySelector("#startTime");
const endTimeSelector = document.querySelector("#endTime")
const constructorDiv = document.querySelector("#constructor");
const listUl = document.querySelector("#list")

constructorDiv.style.display = "none"
let show = false

const makeConstructorVisibleButton = document.querySelector("#makeConstructorVisible");
makeConstructorVisibleButton.addEventListener("click", () =>{
    if (show) {
        constructorDiv.style.display = "none"
        show = false
    } else {
        constructorDiv.style.display = "block";
        show = true
    }
    
})

const constructButton = document.querySelector("#constructButton");
constructButton.addEventListener("click", () => {
    if (dateSelector === null) {
        makeInterest(descriptionField.value);
        constructorDiv.style.display = "none";
        show = false
        descriptionField.value = "";
        imgSelector.value = null;

    } else {
        makeEvent(titleField.value, descriptionField.value, dateSelector.value, startTimeSelector.value, endTimeSelector.value)
        constructorDiv.style.display = "none";
        show = false
        titleField.value = "";
        descriptionField.value = "";
        dateSelector.value = "0000-00-00";
        startTimeSelector.value = "00:00";
        endTimeSelector.value = "00:00";
    }
})
