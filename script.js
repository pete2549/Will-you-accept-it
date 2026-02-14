const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionContainer = document.getElementById('question-container');
const flowerContainer = document.getElementById('flower-container');

let noClickCount = 0;
const messages = [
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;("
];

noBtn.addEventListener('click', () => {
    noClickCount++;
    
    // Increase Yes button size
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    const newSize = currentSize * 1.5;
    yesBtn.style.fontSize = `${newSize}px`;
    yesBtn.style.padding = `${parseFloat(window.getComputedStyle(yesBtn).paddingTop) * 1.5}px ${parseFloat(window.getComputedStyle(yesBtn).paddingRight) * 1.5}px`;

    // Change No button text (optional fun feature)
    const randomMessage = messages[Math.min(noClickCount, messages.length - 1)];
    noBtn.innerText = randomMessage;

    // Check click count
    if (noClickCount >= 10) {
        noBtn.style.display = 'none';
        makeYesBtnFullScreen();
    }
});

function makeYesBtnFullScreen() {
    yesBtn.style.position = 'fixed';
    yesBtn.style.top = '0';
    yesBtn.style.left = '0';
    yesBtn.style.width = '100vw';
    yesBtn.style.height = '100vh';
    yesBtn.style.fontSize = '10vw'; // Responsive font size
    yesBtn.style.zIndex = '100';
    yesBtn.style.display = 'flex';
    yesBtn.style.alignItems = 'center';
    yesBtn.style.justifyContent = 'center';
    yesBtn.style.borderRadius = '0';
    
    // Reset padding to avoid weird scaling issues in full screen
    yesBtn.style.padding = '0';
}

yesBtn.addEventListener('click', () => {
    questionContainer.classList.add('hidden');
    flowerContainer.classList.remove('hidden');
    
    // If the button was full screen, we might want to reset potential styles on body/container 
    // but since we hide the container, it should be fine.
});
