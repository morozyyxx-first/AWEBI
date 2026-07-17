const input = document.getElementById("input");
const form = document.getElementById("input-form");
let chat = document.getElementById("chat");

form.addEventListener("submit", async(event) => {
    event.preventDefault();
    chat.insertAdjacentHTML("beforeend", 
        `<label class="user-input">${input.value}</label><br>`
    )
    await fetch("http://192.168.100.51:7777/ai/response", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            text: input.value
        })
    })
    .then(res => res.text())
    .then(formatted_res => formatted_res
        .replace(/^"|"$/g, "")
        .replace(/\\n/g, "<br>"))
    .then(answer => {
        chat.insertAdjacentHTML("beforeend", 
            `<label class="ai-answer">${answer}</label><br>`
        )
    })
    input.value = "";
})