// document.getElementsByTagName("input")[5].addEventListener("click", function () {
//     document.getElementById("screen").value += document.getElementsByTagName("input")[5].value;  /* number 7 */
// })
// document.getElementsByTagName("input")[6].addEventListener("click", function () {
//     document.getElementById("screen").value += document.getElementsByTagName("input")[6].value;  /* number 8 */
// })
// document.getElementsByTagName("input")[7].addEventListener("click", function () {
//     document.getElementById("screen").value += document.getElementsByTagName("input")[7].value;  /* number 9 */
// })
// document.getElementsByTagName("input")[9].addEventListener("click", function () {
//     document.getElementById("screen").value += document.getElementsByTagName("input")[9].value; /* number 4 */
// })


// ON/OFF button 
const onOffBtn = document.querySelector('button[type="button"]');
const screen = document.getElementById("screen");
const buttons = document.querySelectorAll('#calculator input[type="button"], #calculator input[type="reset"]');

let isOn = true;

onOffBtn.addEventListener("click", function () {
    isOn = !isOn;
    screen.disabled = !isOn;
    buttons.forEach(btn => btn.disabled = !isOn);
    if (!isOn) {
        screen.value = "";
        screen.placeholder = "OFF";
        onOffBtn.textContent = "ON";
    } else {
        screen.placeholder = "0";
        onOffBtn.textContent = "OFF";
    }
});



/* Using loop to print out numbers when clicked */
for (let number = 3; number <= 19; number++) {
    document.getElementsByTagName("input")[number].addEventListener("click", function () {
        document.getElementById("screen").value += document.getElementsByTagName("input")[number].value
    })
}

/* equal to button */
document.getElementById("equal-to").addEventListener("click", function () {
    document.getElementById("screen").value = eval(document.getElementById("screen").value)
})


/* del button */
document.getElementById("del").addEventListener("click", function () {
    document.getElementById("screen").value = document.getElementById("screen").value.slice(0, -1)
})