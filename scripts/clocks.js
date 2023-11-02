class Clock {
    days = 0;
    hours = 0;
    minutes = 0;
    seconds = 0;
    
    constructor(title) {
        this.title = title;
        this.startDate = new Date().getTime();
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
        return `${this.days} days, ${this.hours} hours, ${this.minutes} minutes, ${this.seconds} seconds`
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
    div = document.createElement("div");
    title = document.createElement("h1");
    face = document.createElement("h1");
    resetButton = document.createElement("button");
    removeButton = document.createElement("button");

    constructor(title, removeFunction) {
        this.clock = new Clock(title)
        
        this.title.textContent = this.clock.title;
        this.face.textContent = this.clock.displayTime();
        this.resetButton.textContent = "reset clock";
        this.removeButton.textContent = "remove clock";

        this.resetButton.addEventListener("click", () => {
            if (confirm("Reset Clock?")) {
                this.clock.resetClock();
            }
        });
        this.removeButton.addEventListener("click", () => {
            if (confirm("Remove Clock?")) {
                removeFunction(this);
                this.div.remove();
            }
        });

        this.div.append(this.title);
        this.div.append(this.face);
        this.div.append(this.resetButton);
        this.div.append(this.removeButton);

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
    myBody.append(o.getDiv());
}

function updateHtml() {
    clockDivList.forEach(clock => clock.update());
}

function newClock() {
    let title = window.prompt("Name Clock");
    if (title != null && title != "") {
        let clockDiv = new ClockDiv(title, removefromClockDive);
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

let clockDivList = [];

const myBody = document.querySelector("#clockList");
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


setInterval(updateHtml, 10 );


