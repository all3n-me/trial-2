const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const container = document.querySelector(".container");

// Handle Yes click
yesButton.addEventListener("click", () => {
    container.innerHTML = `
        <img src="ARE YOU SURE.gif" alt="Suss Gif" class="profile-image">
        <h1>Are you sure? </h1>
        <div class="button-container">
            <button id="sureYes" class="btn yes">Yes</button>
            <button id ="nobutton" class="btn no">NO</button>
        </div>
    `;

    // Add event for the new "Yes"
    document.getElementById("sureYes").addEventListener("click", () => {
        container.innerHTML = `
         <img src="happy.gif" alt="Suss Gif" class="profile-image">
            <h1>Yay! 🎉 I knew it was you, Trisha ❤️</h1>
        
           <a href= "ask.html"><button class="btn yes">Click Me!</button></a>

        `;
        //Add confetti effect
        const confettiSettings = { target: 'confetti-canvas' };
        const confetti = new ConfettiGenerator(confettiSettings);
        confetti.render();
    
    });
    // Handle No click
noButton.addEventListener("click", () => {
    alert("Nice try, this ain't for you. Get Trisha! 🚫");
})
});


