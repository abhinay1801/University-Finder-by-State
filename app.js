let url = "http://universities.hipolabs.com/search?country=india";

let btn = document.querySelector("button");

btn.addEventListener("click", async () => {
    let input = document.querySelector("input");
    let inp = input.value.trim();
    
    if (!inp) {
        alert("Please enter the city name.");
        return;
    }

    let res = await getcollege();
    console.log(inp);
    showcollege(res, inp);
    input.value = "";
});

function showcollege(carr, inp) {
    let list = document.querySelector("ul");
    list.innerHTML = "";

    let found = false;

    for (let c of carr) {
        let state = c["state-province"];
        if (state && state.toLowerCase() === inp.toLowerCase()) {
            let l = document.createElement("li");
            l.innerText = c.name;
            list.appendChild(l);
            found = true;
        }
    }

    if (!found) {
        let noResult = document.createElement("li");
        noResult.innerText = "No colleges found in the specified state.";
        list.appendChild(noResult);
    }
}

async function getcollege() {
    try {
        let res = await axios.get(url);
        console.log(res.data);
        return res.data;
    } catch (e) {
        console.error("Error fetching data:", e);
        return [];
    }
}
