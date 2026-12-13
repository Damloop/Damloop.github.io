const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

    document.body.innerHTML = `
        <div class="container">

            <h1>TICKET #001</h1>

            <p><strong>USER:</strong></p>
            <p>Carlos Mendez</p>

            <p><strong>ISSUE:</strong></p>
            <p>Unable to access Outlook.</p>

            <button id="credentialsBtn">
                CHECK CREDENTIALS
            </button>

            <button>
                RESTART OUTLOOK
            </button>

            <button>
                RESET PASSWORD
            </button>

            <br><br>

            <p style="font-size:12px;color:#999;">
                Last login: 03:13 AM
            </p>

            <p style="font-size:12px;color:#999;">
                Employee ID: 8472
            </p>

        </div>
    `;

    document.getElementById("credentialsBtn")
        .addEventListener("click", () => {

            document.body.innerHTML = `
                <div class="container">

                    <h1>INCIDENT RESOLVED</h1>

                    <p>+25 XP</p>

                    <br>

                    <p style="color:#999;">
                        Outlook access restored.
                    </p>

                    <br><br>

                    <div style="border:1px solid #444;padding:15px;max-width:500px;margin:auto;">

                        <strong>SYSTEM LOG</strong>

                        <br><br>

                        USER:
                        Carlos Mendez

                        <br>

                        STATUS:
                        Active

                        <br>

                        Last login:
                        03:13 AM

                        <br>

                        Previous login:
                        03:13 AM

                        <br>

                        Previous login:
                        03:13 AM

                        <br>

                        Previous login:
                        03:13 AM

                    </div>

                </div>
            `;
        });

});
