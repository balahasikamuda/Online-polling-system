async function vote(language) {

    const response = await fetch("http://localhost:5000/vote", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            option_name: language
        })
    });

    const data = await response.json();

    alert(data.message);
}

async function showResults() {

    const response = await fetch("http://localhost:5000/results");

    const data = await response.json();

    let output = "";

    data.forEach(item => {
        output += `
            <p>
                ${item.option_name} : ${item.votes} votes
            </p>
        `;
    });

    document.getElementById("results").innerHTML = output;
}