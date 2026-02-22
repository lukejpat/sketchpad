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
    let elementDim = Math.floor(containerDim/elementNo);
    containerDim = elementDim * elementNo;
    //Resize container to be flush with child elements to prevent mouseover event 
    // triggering on container. pixels are only integers, so if container is 
    // slightly bigger then it gets hit too.`
    containerRef.style.width = `${containerDim}px`;
    containerRef.style.height = `${containerDim}px`;
    for (let i=0; i < elementNo**2; i++) {
        divRef = document.createElement("div");
        divArray.push(divRef);
        divDim = containerDim/elementNo;
        divArray[i].style.height = `${elementDim}px`;
        divArray[i].style.width = `${elementDim}px`;
        divArray[i].style.backgroundColor = "rgb(255, 185, 196)"; 
        divArray[i].style.opacity = "0.0"

        containerRef.appendChild(divArray[i]);

    }
    return divArray;
}

function changeGridColour(event) {
 
    event.target.style.opacity = (event.target.style.opacity*100 + 10)/100;
}
load();
