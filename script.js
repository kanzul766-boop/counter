
var counter = 0;


function increase() {
    counter = counter + 1;
    document.getElementById("count").innerHTML = counter;
}


function decrease() {
    if (counter > 0) {
        counter = counter - 1;
    }
    document.getElementById("count").innerHTML = counter;
}


function restart() {
    counter = 0;
    document.getElementById("count").innerHTML = counter;
}