const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const container = document.querySelector(".container");

// Initial Yes click → Food question
yesButton.addEventListener("click", () => {
    container.innerHTML = `
    <h1>What’s my favourite food? 🍩🥐</h1>
    <div class="quiz-container">
        <div class="option">
            <img src="Soughnut.png" alt="Doughnut" class="quiz-image">
            <button id="doughnutBtn" class="btn yes">Soughnuts 😝</button>
        </div>
        <div class="option">
            <img src="croissant1920x1080.jpg" alt="Croissant" class="quiz-image">
            <button id="croissantBtn" class="btn no">Croissant 🤤</button>
        </div>
        <p> (FYI!!It's not pizza 🍕 or burgers 🍔, just so you know!)</p>
        <p>Choose wisely! 😉</p>

    </div>
    <canvas id="confetti-canvas"></canvas>
`;



    document.getElementById("doughnutBtn").addEventListener("click", () => {
        container.innerHTML = `
            <img src="happy.gif" alt="Happy Gif" class="profile-image">
            <h1>Yay! 🎉 Now I know it’s you</h1>
            <p>Now that you’re here… I have something to ask you 😉</p>
            <a href="bigQ.html"><button class="btn yes">Click Me!</button></a>
            <canvas id="confetti-canvas"></canvas>
        `;

        // Trigger confetti effect 🎊
        const confettiSettings = { target: 'confetti-canvas' };
        const confetti = new ConfettiGenerator(confettiSettings);
        confetti.render();
    });

    // Wrong answer (croissant)
    document.getElementById("croissantBtn").addEventListener("click", () => {
        container.innerHTML = `
         <img src="sad.gif" alt="Happy Gif" class="profile-image">
            <h1>What have you done with Trisha?💔</h1>
            <p>I'll get you back if you've even laid a finger on her!😡</p>
            <a href="ask.html"><button class="btn yes">Go back</button></a>

`; });
});

// Original No click from first screen
noButton.addEventListener("click", () => {
    alert("Nice try, this ain't for you. Get Trisha! 🚫");
});
