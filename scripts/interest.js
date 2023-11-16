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
    descriptionElement.setAttribute("id", "interestDescription")
    descriptionElement.setAttribute("class", "rightMargin")
    descriptionElement.textContent = description;
    interestLi.appendChild(descriptionElement);

    let applicants = document.createElement("p");
    applicants.setAttribute("class", "rightMargin c-info")
    interestLi.appendChild(applicants);

    let applyButton = document.createElement("button");
    applyButton.textContent = "JA";
    applyButton.setAttribute("class", "applyButton");
    applyButton.setAttribute("title", "Meld deg på")
    applyButton.addEventListener("click", () => {
        let nameList = applicants.textContent.split(", ");
        let name = window.prompt("Hvem er du?");
        if (!nameList.includes(name) && name !== "" && name !== null) {
            if (applicants.textContent === "") {
                applicants.textContent = name;
            } else {
                applicants.textContent += ", " + name;
            }
        }
    })
    interestLi.appendChild(applyButton);
    
    addDeleteButton(interestLi, "Fjern interesse?");

    let info = document.createElement("p");
    info.setAttribute("class", "dateInfo");
    info.textContent = new Date().toDateString();
    interestLi.appendChild(info);
    
    sortedByPostDate.splice(0, 0, interestLi);
    contentUl.prepend(interestLi);
    return interestLi
}

function addDeleteButton(parent, text) {
    let deleteButton = document.createElement("button");
    deleteButton.addEventListener("click", () => {
        if (confirm(text)) {
            contentUl.removeChild(parent);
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


function clearContent() {
    let elements = contentUl.childNodes;
    while(elements.length > 0) {
        elements[0].parentNode.removeChild(elements[0]);
    }
}


function initialize() {
    let interest0 = makeInterest("Eg tenke å spille vollibal i sommer, kim ønske å verra med?");
    let imgChild = interest0.children[0]
    imgChild.src = "img/interest/volliball.jpg"
    interest0.children[2].textContent = "Vebjørn, Pernille, Ragnhild"
    interest0.children[5].textContent = "mon feb 28 2023"

    
    let interest1 = makeInterest("Kim her e interesert i å spille nogge bretspill?")
    imgChild = interest1.children[0]
    imgChild.src = "img/interest/boardgame.jpg"
    interest1.children[2].textContent = "Artemis, Ragnhild, Vebjørn, Adrian"
    interest1.children[5].textContent = "Thu oct 8 2023"

    let interest2 = makeInterest("Nogen her så ønske å værre med når eg ser på anime?")
    imgChild = interest2.children[0]
    imgChild.src = "img/interest/anime.jpg"
    interest2.children[2].textContent = "Artemis, Pernille"
    interest2.children[5].textContent = "Fri may 3 2023"

    let interest3 = makeInterest("E folk her interesert i å spille MTG?")
    imgChild = interest3.children[0]
    imgChild.src = "img/interest/mtg.jpg"
    interest3.children[2].textContent = "Adrian, Vebjørn"
    interest3.children[5].textContent = "Thu des 8 2022"

    let interest4 = makeInterest("E me intereserte i å få te nogge secret hitler?")
    imgChild = interest4.children[0]
    imgChild.src = "img/interest/sh.jpg"
    interest4.children[2].textContent = "Artemis, Adrian, Pernille, Ragnhild, Vebjørn"
    interest4.children[5].textContent = "Sat sep 17 2022"

    
}

let sortedByPostDate = [];

const contentUl = document.querySelector("#content");
const constructorDiv = document.querySelector("#constructor");
const descriptionInput = document.querySelector("#descriptionInput");
const imgSelector = document.querySelector("#img");

const openConstructorButton = document.querySelector("#openConstructor");  
openConstructorButton.addEventListener("click", () => {  // NOTE: And technically, you will never be able to press the button to remove it. Added an element in the background in events so that when you click the dark back, it would close the screen
    if (constructorDiv.style.display == "block") {
        constructorDiv.style.display = "none";
    } else {
        constructorDiv.style.display = "block";
    }
})

const constructButton = document.querySelector("#constructButton");
constructButton.addEventListener("click", () => {
    if (descriptionInput.value !== "" && imgSelector.files.length !== 0) {
        console.log(imgSelector.files.length)
        makeInterest(descriptionInput.value);
        imgSelector.value = null;
        descriptionInput.value = ""
        constructorDiv.style.display = "none";
        document.getElementById("errorMessage").style.display = "none"
    } else {
        document.getElementById("errorMessage").style.display = "block"
    }
    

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

initialize();