// Debouncing user input - man vill börja söka efter en delay på tangentbordstryckningen

const inputElement = document.getElementById("inputElement");
const typingInterval = 200;
let typingTimerId;

inputElement.addEventListener("keyup", function() {


    // Clear timeout
    clearTimeout(typingTimerId);

    // setTimeout to postone search
    typingTimerId = setTimeout(function () {
        // Perform search after typingInterval in ms
        performSearch(inputElement.value)
    }, typingInterval)

})


function performSearch(searchTerm) {
    console.log("You search results for " + searchTerm);
}