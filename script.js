const fortrack = document.getElementById("track");


let thaorder = "chrono";
let allornah = "all";
let watchedmovies = JSON.parse(localStorage.getItem("watchedmovies") || "[]");

function countinghowmanymovieswatched() {
    const completed = MCU.filter( d => watchedmovies.includes(d.title)).length;
    document.getElementById("count").textContent = `${completed} / ${MCU.length} watched`;
    document.getElementById("fill").style.width = (completed / MCU.length * 100) +  "%";
}



function render() {
    let mainline = [...MCU];
    
    if (thaorder === "release") {
        mainline.sort((a,b) => a.release.localeCompare(b.release));

    }
    if (allornah !== "all") {
        mainline = mainline.filter(d => d.format === allornah);

    }

    fortrack.innerHTML = mainline.map(d => `
        <div class="item ${d.format} ${watchedmovies.includes(d.title) ? "watched" : ""} ${d.title === "Avengers: Doomsday" ? "finale" : ""}" data-title="${d.title}">
            <div class="card">${d.title}</div>
        </div>
    `).join("");

    document.getElementById("scroller").scrollLeft = 0;
    countinghowmanymovieswatched();
}

document.getElementById("controls").addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;

    if (btn.dataset.order) thaorder = btn.dataset.order;
    if (btn.dataset.filter) allornah = btn.dataset.filter;

    const newgroup = btn.dataset.order ? "[data-order]" : "[data-filter]";
    document.querySelectorAll("#controls " + newgroup).forEach(b => b.classList.remove("on"));
    btn.classList.add("on");
        
    render();
});


fortrack.addEventListener("click", e=>{
    const card = e.target.closest(".card");
    if (!card) return;

    const item = card.closest(".item");
    const tile = item.dataset.title;

    if (watchedmovies.includes(tile)) watchedmovies = watchedmovies.filter(t => t !== tile);
    else watchedmovies.push(tile);

    localStorage.setItem("watchedmovies", JSON.stringify(watchedmovies));
    item.classList.toggle("watched");
    countinghowmanymovieswatched();
});


const DOOMSDAY = new Date("2026-12-16T00:00:00") //uk release-for me //

function getthecountdown() {
    const ms = DOOMSDAY - new Date();
    const yah = document.getElementById("countdown");
    
    if (ms <= 0) {
        yah.textContent = "Doomsday is out and RDJ is back! :D";
        return;
    }

    const daysleft = Math.floor(ms / 86400000);
    const hoursleft = Math.floor(ms/3600000) %24;
    yah.textContent =`${daysleft} days ${hoursleft} hours until avengers: doomsday <3`;
}

const sidescroller = document.getElementById("scroller");

sidescroller.addEventListener("wheel", e => {
    if (Maths.abs(e.deltaY)>Maths.abs(e.deltaX)) {
        sidescroller.scrollLeft += e.deltaY;
        e.preventDefault();
    }
}, {passive:false});

getthecountdown();
setInterval(getthecountdown, 60000);

render();   