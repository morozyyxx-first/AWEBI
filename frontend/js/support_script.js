const message = document.getElementById("input");
const chat = document.getElementById("chat");
const form = document.getElementById("input-form");

form.addEventListener("submit", async(event) => {
    event.preventDefault();
    chat.insertAdjacentHTML("beforeend", 
        `<label class="user-input">${message.value}</label><br>`
    )
    await fetch("http://192.168.100.51:7777/support/request", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            text: message.value
        })
    })
    .then(res => res.text())
    .then(formatted_res => formatted_res.replace(/^"|"$/g, ""))
    .then(answer => {
        chat.insertAdjacentHTML("beforeend", 
            `<label class="support-answer">${answer}</label><br>`
        )
    })
    message.value = "";
})