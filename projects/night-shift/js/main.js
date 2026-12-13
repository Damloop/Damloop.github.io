const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

    document.body.innerHTML = `
        <div class="container">

            <h1>TICKET #001</h1>

            <p><strong>USER:</strong></p>
            <p>Carlos Mendez</p>

            <p><strong>ISSUE:</strong></p>
            <p>Unable to access Outlook.</p>

            <button>CHECK CREDENTIALS</button>

            <button>RESTART OUTLOOK</button>

            <button>RESET PASSWORD</button>

            <br><br>

            <small>
                Last login: 03:13 AM
            </small>

        </div>
    `;

});
