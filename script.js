// Get elements
const nameInput = document.getElementById("name");
const idInput = document.getElementById("idNumber");
const departmentInput = document.getElementById("department");
const designationInput = document.getElementById("designation");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const bloodInput = document.getElementById("blood");
const photoInput = document.getElementById("photo");

const cardName = document.getElementById("cardName");
const cardId = document.getElementById("cardId");
const cardDepartment = document.getElementById("cardDepartment");
const cardDesignation = document.getElementById("cardDesignation");
const cardPhone = document.getElementById("cardPhone");
const cardEmail = document.getElementById("cardEmail");
const cardBlood = document.getElementById("cardBlood");

const cardPhoto = document.getElementById("cardPhoto");

const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");
const printBtn = document.getElementById("printBtn");
const resetBtn = document.getElementById("resetBtn");


// Generate Card
generateBtn.addEventListener("click", function () {

    if (
        nameInput.value.trim() === "" ||
        idInput.value.trim() === "" ||
        departmentInput.value.trim() === ""
    ) {
        alert("Please enter Name, ID Number and Department.");
        return;
    }

    cardName.textContent = nameInput.value;
    cardId.textContent = idInput.value;
    cardDepartment.textContent = departmentInput.value;

    cardDesignation.textContent =
        designationInput.value || "Student";

    cardPhone.textContent =
        phoneInput.value || "+91 XXXXX XXXXX";

    cardEmail.textContent =
        emailInput.value || "example@email.com";

    cardBlood.textContent =
        bloodInput.value || "N/A";

    alert("ID Card generated successfully!");
});


// Upload Profile Photo
photoInput.addEventListener("change", function (event) {

    const file = event.target.files[0];

    if (!file) {
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {
        cardPhoto.src = e.target.result;
    };

    reader.readAsDataURL(file);
});


// Download Card
downloadBtn.addEventListener("click", function () {

    const card = document.getElementById("idCard");

    html2canvas(card, {
        scale: 3,
        backgroundColor: "#ffffff"
    }).then(function (canvas) {

        const link = document.createElement("a");

        link.download = "my-id-card.png";

        link.href = canvas.toDataURL("image/png");

        link.click();

    });

});


// Print Card
printBtn.addEventListener("click", function () {

    const card = document.getElementById("idCard");

    html2canvas(card, {
        scale: 3
    }).then(function (canvas) {

        const image = canvas.toDataURL("image/png");

        const printWindow = window.open("", "_blank");

        printWindow.document.write(`
            <html>
            <head>
                <title>Print ID Card</title>

                <style>
                    body {
                        margin: 0;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        min-height: 100vh;
                    }

                    img {
                        width: 380px;
                    }
                </style>

            </head>

            <body>

                <img src="${image}">

                <script>
                    window.onload = function () {
                        window.print();
                    };
                <\/script>

            </body>
            </html>
        `);

        printWindow.document.close();

    });

});


// Reset
resetBtn.addEventListener("click", function () {

    document.getElementById("idForm").reset();

    cardName.textContent = "Your Name";
    cardId.textContent = "STU000000";
    cardDepartment.textContent = "Computer Science";
    cardDesignation.textContent = "Student";
    cardPhone.textContent = "+91 XXXXX XXXXX";
    cardEmail.textContent = "example@email.com";
    cardBlood.textContent = "O+";

    cardPhoto.src = "https://via.placeholder.com/150";
});