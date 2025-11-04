
// setTimeout - körs EN gång efter en viss tid (ms)

setTimeout(function() {
    // Det som ska köras efter viss delay
    console.log("Denna funktion anropas efter 3 sekunder");
}, 3000);




// setInterval - körs UPPREPADE gånger med en viss intervall i ms

setInterval(updateFn, 3000);

function updateFn() {
    console.log("Denna funktion körs varje 3 sekunder");
}

