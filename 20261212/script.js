function toggleMoreInfo() {
    const infoDiv = document.getElementById("moreInfo");
    const btn = document.getElementById("toggleBtn");

    if (infoDiv.style.display === "none") {
        infoDiv.style.display = "block";
        btn.innerText = "ซ่อนข้อมูลเพิ่มเติม";
    } else {
        infoDiv.style.display = "none";
        btn.innerText = "ดูข้อมูลติดต่อและที่อยู่แบบเต็ม";
    }
}

function validateForm() {
    const nameInput = document.getElementById("senderName");
    const emailInput = document.getElementById("senderEmail");
    const messageInput = document.getElementById("senderMessage");
    const statusText = document.getElementById("statusMessage");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name === "" || email === "" || message === "") {
        statusText.innerText = "* กรุณากรอกข้อมูลให้ครบถ้วนทุกช่อง";
        alert("กรุณากรอกข้อมูลให้ครบถ้วน");
        return;
    }

    statusText.innerText = "";
    alert("ส่งข้อความเสร็จสิ้น");

    nameInput.value = "";
    emailInput.value = "";
    messageInput.value = "";
}