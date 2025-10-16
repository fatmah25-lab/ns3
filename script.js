
// ضع IP الخاص بالـESP32 هنا
const ESP32_IP = "192.168.1.45";

async function updateSensors() {
  try {
    const res = await fetch(`http://${ESP32_IP}/sensors`);
    const data = await res.json();
    document.getElementById("temp").innerText = data.temp;
    document.getElementById("hum").innerText = data.hum;
    document.getElementById("air").innerText = data.air;
    document.getElementById("fan").innerText = data.air > 400 ? "تشغيل" : "إيقاف";
  } catch (err) {
    console.error("خطأ في الاتصال بـ ESP32:", err);
  }
}
setInterval(updateSensors, 2000);
updateSensors();

// التحكم في الروائح
function sendCommand(type, state) {
  fetch(`http://${ESP32_IP}/${type}?state=${state}`);
}

document.querySelector(".coffee").addEventListener("click", function() {
  const active = this.classList.toggle("active");
  sendCommand("coffee", active ? 1 : 0);
});
document.querySelector(".oud").addEventListener("click", function() {
  const active = this.classList.toggle("active");
  sendCommand("oud", active ? 1 : 0);
});
document.querySelector(".musk").addEventListener("click", function() {
  const active = this.classList.toggle("active");
  sendCommand("musk", active ? 1 : 0);
});
