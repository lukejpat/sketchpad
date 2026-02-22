const INIT_SIZE = 16;

function load() {
    const container = document.querySelector(".container");
    let contDim = 500
    container.style.width = `${contDim}px`;
    container.style.height = `${contDim}px`;
    let divs = createGrid(INIT_SIZE, contDim, container);
    
    container.addEventListener("mouseover",changeGridColour)

}

function createGrid(elementNo, containerDim, containerRef) {
    let divRef;
    let divArray = [];
    let divDim = 0;
    for (let i=0; i < elementNo**2; i++) {
        divRef = document.createElement("div");
        divArray.push(divRef);
        divDim = containerDim/elementNo;
        divArray[i].style.height = `${(Math.floor(containerDim/elementNo))}px`;
        divArray[i].style.width = `${(Math.floor(containerDim/elementNo))}px`;
        divArray[i].style.backgroundColor = "rgb(240, 240, 240)";  

        containerRef.appendChild(divArray[i]);

    }
    return divArray;
}

function changeGridColour() {
    event.target.style.backgroundColor = "blue";
}
load();
