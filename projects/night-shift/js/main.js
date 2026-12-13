const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

    document.body.innerHTML = `
        <div class="container">

            <h1>TICKET #001</h1>

            <p><strong>USER</strong></p>
            <p>Carlos Mendez</p>

            <p><strong>DEPARTMENT</strong></p>
            <p>Finance</p>

            <p><strong>ISSUE</strong></p>
            <p>Unable to access Outlook.</p>

            <br>

            <button id="correctAnswer">
                CHECK CREDENTIALS
            </button>

            <button id="wrong1">
                RESTART OUTLOOK
            </button>

            <button id="wrong2">
                RESET PASSWORD
            </button>

            <br><br>

            <p class="notice">
                Last login: 03:13 AM
            </p>

        </div>
    `;

    document
        .getElementById("correctAnswer")
        .addEventListener("click", () => {

            document.body.innerHTML = `
                <div class="container">

                    <h1>INCIDENT RESOLVED</h1>

                    <h2>+25 XP</h2>

                    <br>

                    <div style="
                        border:1px solid #333;
                        padding:20px;
                        max-width:600px;
                        margin:auto;
                        text-align:left;
                    ">

                        <p>SYSTEM LOG</p>

                        <hr>

                        <p>USER: Carlos Mendez</p>

                        <p>STATUS: Active</p>

                        <p>LAST LOGIN: 03:13 AM</p>

                        <p>PREVIOUS LOGIN: 03:13 AM</p>

                        <p>PREVIOUS LOGIN: 03:13 AM</p>

                        <p>PREVIOUS LOGIN: 03:13 AM</p>

                        <br>

                        <p style="color:#666;">
                            Log verification failed.
                        </p>

                    </div>

                </div>
            `;
        });

    document
        .getElementById("wrong1")
        .addEventListener("click", () => {

            alert("INCORRECT ACTION");
        });

    document
        .getElementById("wrong2")
        .addEventListener("click", () => {

            alert("INCORRECT ACTION");
        });

});
