const fortrack = document.getElementById("track");


let thaorder = "chrono";
let allornah = "all";

function render() {
    let mainline = [...MCU];
    
    if (thaorder === "release") {
        mainline.sort((a,b) => a.release.localeCompare(b.release));

    }

    if (allornah !== "all") {
        mainline = mainline.filter(d => d.format === allornah);

    }

    fortrack.innerHTML = mainline.map(d => `
        <div class="item">
            <div class="card">${d.title}</div>
        </div>
    `).join("");

    document.getElementById("scroller").scrollLeft = 0;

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

render();