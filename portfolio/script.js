

function generateQR() {
    let text = document.getElementById("text").value;

    document.getElementById("qrcode").innerHTML = ""; // Clear Old QR

    if (text.trim() === "") {
        alert("Please enter text!");
        return;
    }

    new QRCode(document.getElementById("qrcode"), {
        text: text,
        width: 200,
        height: 200
    });
}