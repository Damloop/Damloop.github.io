const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

    document.body.innerHTML = `
        <div class="container">

            <h1>TICKET #001</h1>

            <p><strong>USER</strong></p>
            <p>Carlos Mendez</p>

            <p><strong>ISSUE</strong></p>
            <p>Unable to access Outlook.</p>

            <button id="correctAnswer">
                CHECK CREDENTIALS
            </button>

            <button>
                RESTART OUTLOOK
            </button>

            <button>
                RESET PASSWORD
            </button>

            <br><br>

            <small>
                Last login: 03:13 AM
            </small>

        </div>
    `;

    document
        .getElementById("correctAnswer")
        .addEventListener("click", () => {

            document.body.innerHTML = `
                <div class="container">

                    <h1>INCIDENT RESOLVED</h1>

                    <p>+25 XP</p>

                    <br>

                    <div style="
                        border:1px solid #333;
                        padding:20px;
                        max-width:500px;
                        margin:auto;
                    ">

                        <p>SYSTEM LOG</p>

                        <p>USER: Carlos Mendez</p>

                        <p>STATUS: Active</p>

                        <p>Last login: 03:13 AM</p>

                        <p>Previous login: 03:13 AM</p>

                        <p>Previous login: 03:13 AM</p>

                        <p>Previous login: 03:13 AM</p>

                        <br>

                        <p style="color:#666;">
                            Log verification failed.
                        </p>

                    </div>

                </div>
            `;
        });

});
