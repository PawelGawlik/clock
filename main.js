document.addEventListener("DOMContentLoaded", () => {
        const APP = {
            p: document.createElement("p"),
            div: document.getElementsByClassName("container")[0],
            times: document.getElementsByTagName("time"),
            today () {
                return new Date();
            },
            currentTime (param) {
                return this.today()[param]();
            },
            createTime (param1, param2) {
                const value = this.currentTime(param2);
                this.times[param1].textContent = value < 10 ? `0${value}` : value;
            },
            handleTime () {
                this.createTime(0, "getHours");
                this.createTime(1, "getMinutes");
                this.createTime(2, "getSeconds");
                this.p.remove(),
                this.div.style.display = "block"
            }
        };
        document.body.appendChild(APP.p).textContent = "Wczytuję zegar..."; 
        APP.div.style.display = "none";
        setInterval(APP.handleTime.bind(APP), 1000);
});