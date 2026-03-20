 let qr;

function generateQR() {
    const text = document.getElementById("qrText").value;
    const qrContainer = document.getElementById("qrCode");

    qrContainer.innerHTML = "";

    if (!text) {
        alert("Please enter text");
        return;
    }

    qr = new QRCode(qrContainer, {
        text: text,
        width: 200,
        height: 200
    });

    document.getElementById("downloadBtn").style.display = "inline-block";
}

function downloadQR() {
    const img = document.querySelector("#qrCode img");

    if (!img) {
        alert("Generate QR first!");
        return;
    }

    const link = document.createElement("a");
    link.href = img.src;
    link.download = "qr-code.png";
    link.click();
}