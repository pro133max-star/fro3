const APK_URL = "https://github.com/pro133max-star/fros/releases/download/v1.0.0/forsa.apk";
const installBtn = document.getElementById("installBtn");
const statusText = document.getElementById("status");

function downloadApk() {
  const link = document.createElement("a");
  link.href = APK_URL;
  link.download = "forsa.apk";
  document.body.appendChild(link);
  link.click();
  link.remove();
  statusText.textContent = "تم طلب تنزيل APK. إذا لم يبدأ، اسمح بالتنزيل في المتصفح واضغط الزر مجدداً. بعد اكتماله، افتح forsa.apk من الإشعار أو مجلد التنزيلات.";
}

installBtn.addEventListener("click", downloadApk);
document.getElementById("year").textContent = new Date().getFullYear();
// بعض المتصفحات تمنع التنزيل التلقائي؛ الزر يبقى متاحاً دائماً.
window.addEventListener("load", () => window.setTimeout(downloadApk, 1000));
