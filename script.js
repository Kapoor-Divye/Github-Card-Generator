require("dotenv").config()
const token = process.env.GITHUB_PERSONAL_ACCESS_TOKEN

const submitBtn = document.getElementById("submit-btn")
const downloadBtn = document.getElementById("download-btn")
const cardEl = document.getElementById("card-el")
const img = document.querySelector("#card-el img")

submitBtn.addEventListener("click", () => {
    const customHeaders = {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
    }
    if(token) {
        customHeaders['Authorization'] = `Bearer ${token}`
    }
    const username = document.getElementById("username").value
    const requestUrl = `https://api.github.com/users/${username}`
    
    const apiFetch = fetch(requestUrl, {
        method: "GET",
        headers: customHeaders
    })
    async function getData() {
        const response = await apiFetch
        const data = await response.json()

        if(response.ok) 
            {
                cardEl.innerHTML = `        
                <div class="card" style="width: 18rem;">
                <img src="${data.avatar_url}" crossorigin="anonymous" class="card-img-top" alt="${data.login}'s avatar" >
                <div class="card-body">
                    <h5 class="card-title">${data.name || data.login}</h5>
                    <p class="card-text">${data.bio || "No bio available"}</p>
                    <a href="${data.html_url}" target="_blank" class="btn btn-primary">Go to GitHub</a>
                </div>
                </div>
            `
        } else {
            cardEl.innerHTML = `
            <div class="card" style="width: 18rem;">
                <div class="card-body">
                    <h5 class="card-title">User not found</h5>
                    <p class="card-text">Please check the username and try again.</p>
                </div>
            </div>
            `
        }

        cardEl.style.display = "flex"
        cardEl.style.justifyContent = "center"
        cardEl.style.alignContent = "center"
    }
    getData()
});

downloadBtn.addEventListener("click", downloadCard)

function downloadCard() {
    html2canvas(cardEl, {backgroundColor: "#ffffff12", useCORS: true, allowTaint: true})
    .then(canvas => {
    const link = document.createElement("a")
    link.download = "github-card.png"
    link.href = canvas.toDataURL()
    link.click()
    })
}