function start(){
    createUser("img/users/Ragnhild.png", "Ragnhild", "12312123", "test@gmail.com", "Informatikk", "Nordlending, banner mye")
    createUser("img/users/Artemis.png", "Artemis", "12312123", "test@gmail.com", "Informatikk", "Haugesund eller noe sånt (Vestlandet)")
    createUser("img/users/Vebjørn.png", "Vebjørn", "19841984", "test@gmail.com", "Informatikk", "1984")
    createUser("img/users/Adrian.png", "Adrian", "12481632", "adrian@katt.feline", "Informatikk", "Dukket opp en dag, aner ikke hvor fra")
    createUser("img/users/Pernille.png", "Pernille", "12312123", "test@gmail.com", "Informatikk", "Uhhhh, skal være ærlig, er helt blank her")
}
function createUser(src, name, number, email, study, desc){
    let grid = document.getElementById("vbear-grid-container")
    let div = document.createElement("div")
    div.className = "vbear-grid-item"
    
    let img = document.createElement("img")
    img.src = src

    let contact = document.createElement("div")
    contact.className = "vbear-user-details"

    let h2 = document.createElement("h2")
    h2.innerHTML = name
    
    let pnumber = document.createElement("p")
    pnumber.innerHTML = "Tlf: "+number

    let pemail = document.createElement("p")
    pemail.innerHTML = "Epost: "+email

    let pstudy = document.createElement("p")
    pstudy.innerHTML = "Studie: "+study

    contact.append(h2)
    contact.append(pnumber)
    contact.append(pemail)
    contact.append(pstudy)


    let description = document.createElement("p")
    description.className = "vbear-p"

    description.innerHTML = desc

    div.append(img)
    div.append(contact)
    div.append(description)

    grid.append(div)
}

start()