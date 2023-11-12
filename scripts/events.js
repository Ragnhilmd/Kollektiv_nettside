// Creation menu open and close
document.querySelector('#open-constructor').addEventListener('click', () => {
    document.querySelector('#constructor').style.display = 'flex'
})

document.querySelector('#constructor').addEventListener('click', event => {
    let popup = document.querySelector('#constructor')
    if (event.target === popup) {
        popup.style.display = 'none'
    }
})


// Preview
/* document.querySelectorAll('#creation-inputs > :not(h1)').forEach(element => {
    element.addEventListener('change', event => {
        document.querySelector(`#preview > .${element.id}`).innerText = element.value
    })
}) */

let previewTitle = document.querySelector('#preview > h2')
document.querySelector('#title-input').addEventListener('change', event => {
    previewTitle.innerText = event.target.value
})

let previewPlace = document.querySelector('#preview > .place')
document.querySelector('#place-input').addEventListener('change', event => {
    previewPlace.innerText = event.target.value
})

let previewDesc = document.querySelector('#preview > .description')
document.querySelector('#description-input').addEventListener('change', event => {
    previewDesc.innerText = event.target.value
})

let previewTime = document.querySelector('#preview > .time')
let startInput = document.querySelector('#start-input')
let endInput = document.querySelector('#end-input')
let dateInput = document.querySelector('#date-input')
document.querySelectorAll('.time-input').forEach(element => {
    element.addEventListener('change', () => {
        let date = dateTimeInput.valueAsDate
        let dateString = `${date.getDate()}.${date.getMonth()+1}.${date.getFullYear()}`
        previewTime.innerText = `${startInput.value} - ${endInput.value} | ${dateString}`
    })
})
