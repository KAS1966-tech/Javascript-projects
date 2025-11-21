// function showtoaster(message,duration=3000){
//     const toast = document.querySelector(".toast");
//     toast.textContent = message;
//     toast.classList.remove("hidden","pointer-none");
//     setTimeout(() => {
//         toast.classList.add("hidden","pointer-none");
//     }, duration);
// }

// showtoaster("Hello this is your toaster");
const parent = document.querySelector(".parent")
function createtoaster(config) {
    return function (notification = "empty message") {
        let div = document.createElement("div");
        div.classList.add("toast");
        div.innerText = notification;
        div.classList = `toast ${config.positionX == "right" ? "right" : "left"} ${config.positionY == "top" ? "top" : "bottom"}`;
        parent.appendChild(div);
        setTimeout(() => {
            div.classList.add("hidden");
            div.addEventListener('transitionend',() => {
                div.remove();
            });
        }, config.duration * 1000);
    }
}

let totas1 = createtoaster({
    duration: 3,
    positionX: "right",
    positionY: "bottom"
});
let totas2 = createtoaster({
    duration: 5,
    positionX: "left",
    positionY: "top"
});
let totas3 = createtoaster({
    duration: 3,
    positionX: "right",
    positionY: "top"
});

totas1("This is your toaster");
setTimeout(() => {
    totas1("A best toaster for you hopefull you like it");
}, 2000);
