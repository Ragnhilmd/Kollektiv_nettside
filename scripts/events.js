// Creation menu open and close
let creationPopup = document.querySelector('#creation-popup')
document.querySelector('#open-creation-popup').addEventListener('click', () => {
    creationPopup.style.display = 'flex'
})

creationPopup.addEventListener('click', event => {
    if (event.target === creationPopup) {
        creationPopup.style.display = ''
    }
})


// Preview
let titleInput = document.querySelector('#title-input')
let previewTitle = document.querySelector('#preview > h2')
document.querySelector('#title-input').addEventListener('change', () => {
    previewTitle.innerText = titleInput.value
})

let placeInput = document.querySelector('#place-input')
let previewPlace = document.querySelector('#preview > .place')
document.querySelector('#place-input').addEventListener('change', () => {
    previewPlace.innerText = placeInput.value
})

let descriptionInput = document.querySelector('#description-input')
let previewDesc = document.querySelector('#preview > .description')
document.querySelector('#description-input').addEventListener('change', () => {
    previewDesc.innerText = descriptionInput.value
})

let startInput = document.querySelector('#start-input')
let endInput = document.querySelector('#end-input')
let dateInput = document.querySelector('#date-input')
let previewTime = document.querySelector('#preview > .time')
function createDateString(start, end, date) {
    if (date === null && (start || end)) {  // Only used by preview
        return `${start}\xA0-\xA0${end}`
    }

    let dateString = `${date.getDate()}.${date.getMonth()+1}.${date.getFullYear()}`
    if (start || end) {
        return `${start}\xA0-\xA0${end} | ${dateString}`
    }
    else {
        return `${dateString}`
    }
}
document.querySelectorAll('.time-input').forEach(element => {
    element.addEventListener('change', () => {
        previewTime.innerText = createDateString(startInput.value, endInput.value, dateInput.valueAsDate)
    })
})


// Creation
let contentUl = document.querySelector('#content')
let constructorDiv = document.querySelector('#creation-popup')
let createEventButton = document.querySelector('#create-button')
let creationInputs = document.querySelectorAll('#creation-inputs > :not(h1)')

function createEvent(title, place, start, end, date, description) {
    let eventLi = document.createElement("li")

    let titleElement = document.createElement("h2")
    titleElement.textContent = title
    eventLi.appendChild(titleElement)

    let placeElement = document.createElement("p")
    placeElement.textContent = place
    placeElement.classList.add("place")
    eventLi.appendChild(placeElement)

    let dateAndTime = document.createElement("p")
    dateAndTime.textContent = createDateString(start, end, date.valueAsDate)
    if (start === '') {
        start = '00:00'
    }
    dateAndTime.dataset.time = new Date(`${date.value}T${start}`).getTime()
    dateAndTime.classList.add("time")
    eventLi.appendChild(dateAndTime)

    let descriptionElement = document.createElement("p")
    descriptionElement.textContent = description
    descriptionElement.classList.add("description")
    eventLi.appendChild(descriptionElement)

    // addDeleteButton(eventLi, "Fjern event?")

    // addToSortedByDate(eventLi, date, start, end)
    // sortedByPostDate.splice(0, 0, eventLi)
    contentUl.prepend(eventLi)
}

let previewText = document.querySelectorAll("#preview > *")
function clearInputs() {
    creationInputs.forEach(element => {
        element.value = ''
    })
    document.querySelector('#creation-inputs').scrollTop = 0
    previewText.forEach(element => {
        element.innerText = ""
    })
}

createEventButton.addEventListener('click', () => {
    if (!titleInput.value) {
        alert('Du må oppgi en tittel!')
        return
    }
    if (!placeInput.value) {
        alert('Du må oppgi et sted!')
        return
    }
    if (!dateInput.value) {
        alert('Du må oppgi en dato!')
        return
    }

    createEvent(
        titleInput.value,
        placeInput.value,
        startInput.value,
        endInput.value,
        dateInput,
        descriptionInput.value
    )

    clearInputs()
    creationPopup.style.display = ''
})

document.querySelector('#reset-button').addEventListener('click', clearInputs)


// Sorting

