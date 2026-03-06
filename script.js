const container = document.getElementById("container");
const button = document.getElementById("gridBtn");

// Default grid
createGrid(16);

function createGrid(size){

    container.innerHTML = "";

    let squareSize = 960 / size;

    for(let i = 0; i < size * size; i++){

        const square = document.createElement("div");

        square.classList.add("square");

        square.style.width = squareSize + "px";
        square.style.height = squareSize + "px";

        square.addEventListener("mouseover", function(){
            square.style.backgroundColor = "black";
        });

        container.appendChild(square);
    }
}

// Button event
button.addEventListener("click", function(){

    let newSize = prompt("Enter grid size (Max 100)");

    if(newSize > 100){
        alert("Maximum allowed size is 100");
        return;
    }

    createGrid(newSize);

});