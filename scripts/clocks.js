class Clock {
    days = 0;
    hours = 0;
    minutes = 0;
    seconds = 0;
    
    constructor(title, date) {
        this.title = title;
        this.startDate = date.getTime();
        this.clockDate = this.startDate
    }

    update() {
        let today = new Date().getTime();
        let dif = today - this.clockDate;
        this.days = Math.floor(dif / 86400000);
        dif = dif % 86400000;
        this.hours = Math.floor(dif / 3600000);
        dif = dif % 3600000;
        this.minutes = Math.floor(dif / 60000);
        dif = dif % 60000;
        this.seconds = Math.floor(dif / 1000);
    }

    resetClock() {
        this.clockDate = new Date().getTime();
    }

    displayTime() {
        return `${this.days} dager, ${this.hours} timer, ${this.minutes} minutter, ${this.seconds} sekunder`
    }

    getStartDate() {
        return this.startDate;
    }

    getClockDate() {
        return this.clockDate;
    }

    getTitle() {
        return this.title;
    }
}

class ClockDiv {
    div = document.createElement("li");
    title = document.createElement("h2");
    face = document.createElement("h3");
    info = document.createElement("p");
    count = 0;
    resetButton = document.createElement("button");
    removeButton = document.createElement("button");
    icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');

    constructor(title, removeFunction, date) {
        this.clock = new Clock(title, date)
        
        this.title.textContent = this.clock.title;
        this.face.textContent = this.clock.displayTime();
        this.removeButton.textContent = "X";
        this.dateString = date.toDateString();
        
        this.resetButton.addEventListener("click", () => {
            if (confirm("Nullstill klokke?")) {
                this.clock.resetClock();
                this.count++;
            }
        }); 
        this.removeButton.addEventListener("click", () => {
            if (confirm("Fjern klokke?")) {
                removeFunction(this);
                this.div.remove();
            }
        });
        this.icon.setAttribute("xmlns", "http://www.w3.org/2000/svg")
        this.icon.setAttribute("class", "icons")
        this.icon.setAttribute("viewBox", "0 0 512 512")
        let path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M75 75L41 41C25.9 25.9 0 36.6 0 57.9V168c0 13.3 10.7 24 24 24H134.1c21.4 0 32.1-25.9 17-41l-30.8-30.8C155 85.5 203 64 256 64c106 0 192 86 192 192s-86 192-192 192c-40.8 0-78.6-12.7-109.7-34.4c-14.5-10.1-34.4-6.6-44.6 7.9s-6.6 34.4 7.9 44.6C151.2 495 201.7 512 256 512c141.4 0 256-114.6 256-256S397.4 0 256 0C185.3 0 121.3 28.7 75 75zm181 53c-13.3 0-24 10.7-24 24V256c0 6.4 2.5 12.5 7 17l72 72c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-65-65V152c0-13.3-10.7-24-24-24z')
        this.icon.appendChild(path)
        this.resetButton.appendChild(this.icon)


        this.title.setAttribute("class", "clockTextAttribute");
        this.face.setAttribute("class", "clockTextAttribute");
        this.face.setAttribute("id", "clockface");
        this.info.setAttribute("class", "clockTextAttribute")
        this.resetButton.setAttribute("class", "clockButtonAttribute");
        this.resetButton.setAttribute("title", "nullset klokken");
        this.removeButton.setAttribute("class", "deleteButton");
        this.removeButton.setAttribute("title", "Fjern klokke");
        
        this.div.append(this.title);
        this.div.append(this.face);
        this.div.append(this.info);
        this.div.append(this.resetButton);
        this.div.append(this.removeButton);

        this.div.setAttribute("class", "content-box")
        this.div.classList.add("clockDiv");
    }

    getStartDate() {
        return this.clock.getStartDate();
    }

    getTitle() {
        return this.clock.getTitle();
    }

    getClockDate() {
        return this.clock.getClockDate();
    }

    update() {
        this.clock.update();
        this.face.textContent = this.clock.displayTime();
        this.info.textContent = `Har skjed ${this.count} ganger siden ${this.dateString}`;
    }

    getDiv() {
        return this.div;
    }

    equals(o) {
        sameTitle = this.title == o.title;
        sameStartDate = this.startDate == o.startDate;
        return sameTitle && sameStartDate;
    }


}

function addToBoody(o) {
    myBody.prepend(o.getDiv());
}

function updateHtml() {
    clockDivList.forEach(clock => clock.update());
}

function newClock() {
    let title = window.prompt("Name Clock");
    if (title != null && title != "") {
        let clockDiv = new ClockDiv(title, removefromClockDive, new Date());
        clockDivList.push(clockDiv);
        addToBoody(clockDiv);
    }
}

function sortOldest(x, y) {
    return x.getStartDate() - y.getStartDate();
}

function sortYoungest(x, y) {
    return y.getStartDate() - x.getStartDate();
}

function SortLongest(x, y) {
    return x.getClockDate() - y.getClockDate();
}

function sortShortest(x, y) {
    return y.getClockDate() - x.getClockDate();

}

function removeAll() {
    const elements = myBody.getElementsByClassName("clockDiv");
    while(elements.length > 0) {
        elements[0].parentNode.removeChild(elements[0]);
    }
}

function addAll() {
    clockDivList.forEach(addToBoody);
}

function removefromClockDive(o) {
    let index = clockDivList.indexOf(o)
    if (index !== -1) {
        clockDivList.splice(index, 1)
    }
}

function initialize() {
    let clockDiv0 = new ClockDiv("Sist gang vi rydda fryseren", removefromClockDive, new Date(2023, 8, 12, 15, 24, 43));
    let clockDiv1 = new ClockDiv("Sist gang vi vaske kjøleskap invendig", removefromClockDive, new Date(2023, 9, 16, 12, 34, 50));
    let clockDiv2 = new ClockDiv("Sist gang naboen klaga", removefromClockDive, new Date(2023, 7, 14, 2, 59, 2));
    let clockDiv3 = new ClockDiv("Sist gnag stuebordet ikke ble rydda etter bruk", removefromClockDive, new Date(2023, 10, 12, 18, 46, 55));

    clockDivList.push(clockDiv0)
    clockDivList.push(clockDiv1)
    clockDivList.push(clockDiv2)
    clockDivList.push(clockDiv3)

    addToBoody(clockDiv0)
    addToBoody(clockDiv1)
    addToBoody(clockDiv2)
    addToBoody(clockDiv3)
}

let clockDivList = [];

const myBody = document.querySelector("#content");
const newClockButton = document.querySelector("#newClock");
const sortShortestButton = document.querySelector("#short");
const sortLongestButton = document.querySelector("#longest");
const sortYoungestButton = document.querySelector("#newest");
const sortOldestButton = document.querySelector("#oldest");

newClockButton.addEventListener("click", () => {
    newClock();
});

sortShortestButton.addEventListener("click", () => {
    clockDivList = clockDivList.sort(sortShortest);
    removeAll();
    addAll();
})

sortLongestButton.addEventListener("click", () => {
    clockDivList = clockDivList.sort(SortLongest);
    removeAll();
    addAll();
})

sortYoungestButton.addEventListener("click", () => {
    clockDivList = clockDivList.sort(sortYoungest);
    removeAll();
    addAll();
})

sortOldestButton.addEventListener("click", () => {
    clockDivList = clockDivList.sort(sortOldest);
    removeAll();
    addAll();
})

initialize();
setInterval(updateHtml, 10 );


