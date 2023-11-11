document.querySelector('#open-creation').addEventListener('click', () => {
    document.querySelector('#creation-popup').style.display = 'flex'
})

document.querySelector('#creation-popup').addEventListener('click', event => {
    let popup = document.querySelector('#creation-popup')
    if (event.target === popup) {
        popup.style.display = 'none'
    }
})
