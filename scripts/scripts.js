const INIT_SIZE = 16;

function load() {
    const container = document.querySelector(".container");
    let containerDim = 500
    container.style.width = `${containerDim}px`;
    container.style.height = `${containerDim}px`;

    createGrid(INIT_SIZE, containerDim, container);
    
    container.addEventListener("mouseover",changeGridColour)
    
    const changeGridButton = document.querySelector(".changeGrid");
    changeGridButton.addEventListener("click", function() {changeGridSize(container, containerDim)});

}

function createGrid(elementNo, containerDim, containerRef) {
    let divRef;
    let divDim = 0;
    let elementDim = Math.floor(containerDim/elementNo);
    containerDim = elementDim * elementNo;
    //Resize container to be flush with child elements to prevent mouseover event 
    // triggering on container. pixels are only integers, so if container is 
    // slightly bigger then it gets hit too.`
    containerRef.style.width = `${containerDim}px`;
    containerRef.style.height = `${containerDim}px`;
    for (let i=0; i < elementNo**2; i++) {
        divRef = document.createElement("div");
        divDim = containerDim/elementNo;
        divRef.style.height = `${elementDim}px`;
        divRef.style.width = `${elementDim}px`;
        divRef.style.backgroundColor = "rgb(255, 185, 196)"; 
        divRef.style.opacity = "0.0"

        containerRef.appendChild(divRef);

    }
}

function changeGridColour(event) {
 
    event.target.style.opacity = (event.target.style.opacity*100 + 10)/100;
}

function changeGridSize(container, containerDim) {
    let newGridSize = prompt("Please enter a number of grid elements - 1-100");
    newGridSize = parseInt(newGridSize);
    if (Number.isInteger(newGridSize)) {
        if (newGridSize <= 100 && newGridSize > 0) {
            clearGrid(container);
            createGrid(newGridSize, containerDim, container, divArray);
        }
    } else {
        prompt("Not a valid input")
    }
}
load();

function clearGrid(container) {
    while (container.firstChild) {
        container.removeChild(container.lastChild);
    }
}