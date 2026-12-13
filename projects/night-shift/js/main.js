const startBtn = document.getElementById("startBtn");

let shiftInterval;

startBtn.addEventListener("click", startShift);

function startShift() {

    document.body.innerHTML = `
        <div class="topbar">

            <button id="backBtn">
                ← BACK
            </button>

            <div id="clock">
                SHIFT TIME: 23:00
            </div>

        </div>

        <div class="container">

            <h1>TICKET #001</h1>

            <p><strong>USER</strong></p>
            <p>Carlos Mendez</p>

            <p><strong>DEPARTMENT</strong></p>
            <p>Finance</p>

            <p><strong>ISSUE</strong></p>
            <p>Unable to access Outlook.</p>

            <div class="button-group">

                <button id="correctAnswer">
                    CHECK CREDENTIALS
                </button>

                <button id="wrong1">
                    RESTART OUTLOOK
                </button>

                <button id="wrong2">
                    RESET PASSWORD
                </button>

            </div>

            <br>

            <p class="notice">
                Last login: 03:13 AM
            </p>

        </div>
    `;

    let hour = 23;
    let minute = 0;

    const clock = document.getElementById("clock");

    shiftInterval = setInterval(() => {

        minute++;

        if (minute >= 60) {
            minute = 0;
            hour++;
        }

        if (hour >= 24) {
            hour = 0;
        }

        clock.textContent =
            `SHIFT TIME: ${String(hour).padStart(2,"0")}:${String(minute).padStart(2,"0")}`;

        if(hour === 23 && minute === 13){

            const notice = document.querySelector(".notice");

            if(notice){
                notice.textContent =
                "WARNING: Unrecognized activity detected.";
            }

        }

    }, 3000);

    document
        .getElementById("backBtn")
        .addEventListener("click", () => {

            clearInterval(shiftInterval);

            location.reload();

        });

    document
        .getElementById("correctAnswer")
        .addEventListener("click", () => {

            clearInterval(shiftInterval);

            document.body.innerHTML = `
                <div class="container">

                    <h1>INCIDENT RESOLVED</h1>

                    <h2>+25 XP</h2>

                    <br>

                    <div class="log-box">

                        <p>SYSTEM LOG</p>

                        <hr>

                        <p>USER: Carlos Mendez</p>

                        <p>STATUS: Active</p>

                        <p>LAST LOGIN: 03:13 AM</p>

                        <p>PREVIOUS LOGIN: 03:13 AM</p>

                        <p>PREVIOUS LOGIN: 03:13 AM</p>

                        <p>PREVIOUS LOGIN: 03:13 AM</p>

                        <br>

                        <p class="warning-text">
                            Log verification failed.
                        </p>

                    </div>

                    <br>

                    <button onclick="location.reload()">
                        RETURN TO TERMINAL
                    </button>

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

}
