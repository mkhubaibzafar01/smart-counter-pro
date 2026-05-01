// 1. Sab se pehle Global variables (Taqe error na aaye)
let counterId = 0; 
const addCounterBtn = document.getElementById('add-counter-btn');
const countersGrid = document.getElementById('counters-grid');

// 2. Closure Function (Wohi jo aap ne sahi banaya tha)
function createCounter() {
    let count = 0; 
    return {
        increment: function() { count++; return count; },
        decrement: function() { count--; return count; },
        reset: function() { count = 0; return count; }
    };
}

// 3. Button Click Event
addCounterBtn.addEventListener('click', () => {
    counterId++; // ID barhaein
    
    // Naya closure instance banayein
    const counterLogic = createCounter(); 

    // Naya Card create karein
    const card = document.createElement('div');
    card.className = 'counter-card';
    card.id = `card-${counterId}`;

    card.innerHTML = `
        <button class="delete-btn">❌</button>
        <h2 class="counter-display" id="display-${counterId}">0</h2>
        <div class="card-controls">
            <button class="dec-btn">-</button>
            <button class="reset-btn">Reset</button>
            <button class="inc-btn">+</button>
        </div>
    `;

    // Card ko grid mein shamil karein
    countersGrid.appendChild(card);

    // --- Buttons ko function se jorne ka kaam (Wiring) ---
    
    const display = card.querySelector(`#display-${counterId}`);
    
    // Increment Button
    card.querySelector('.inc-btn').onclick = () => {
        display.innerText = counterLogic.increment();
    };

    // Decrement Button
    card.querySelector('.dec-btn').onclick = () => {
        display.innerText = counterLogic.decrement();
    };

    // Reset Button
    card.querySelector('.reset-btn').onclick = () => {
        display.innerText = counterLogic.reset();
    };

    // Delete Button
    card.querySelector('.delete-btn').onclick = () => {
        card.remove();
    };
});