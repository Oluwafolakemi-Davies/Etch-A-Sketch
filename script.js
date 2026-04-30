const container = document.querySelector('#container');
const btn = document.querySelector('#reset-btn');

// Initial 16x16 grid
createGrid(16);

function createGrid(size) {
    // Clear existing grid
    container.innerHTML = '';

    
    // Total container (960px) / number of squares per side
    const squareSize = 960 / size;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');
        
        // Set size dynamically
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // Add hover effect
        square.addEventListener('mouseenter', () => {
            square.style.backgroundColor = 'black';
        });

        container.appendChild(square);
    }
}

btn.addEventListener('click', () => {
    let userSize = prompt("Enter grid size (Max 100):");
    
    // Convert string to number
    userSize = parseInt(userSize);

    if (isNaN(userSize) || userSize < 1 || userSize > 100) {
        alert("Please enter a number between 1 and 100.");
    } else {
        createGrid(userSize);
    }
});