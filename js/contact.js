/* Contact form -> WhatsApp message */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const status = document.getElementById("registrationFormStatus");
  if (!form || !status) return;

  const whatsappNumber = "201146759606"; // Egypt: 01006896936

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const service = String(data.get("service") || "").trim();
    const market = String(data.get("market") || "").trim();
    const message = String(data.get("message") || "").trim();

    const whatsappMessage = [
      "طلب جديد من موقع سهم المهند",
      "------------------------------",
      `الاسم: ${fullName}`,
      `رقم التواصل: ${contact}`,
      `الخدمة المطلوبة: ${service}`,
      `السوق محل الاهتمام: ${market}`,
      "تفاصيل الطلب:",
      message
    ].join("\n");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    const whatsappWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    if (whatsappWindow) {
      status.textContent = "تم تجهيز رسالة الطلب على واتساب. اضغط إرسال داخل واتساب لإيصالها إلينا.";
    } else {
      status.textContent = "تعذر فتح واتساب تلقائيًا. اسمح بالنوافذ المنبثقة أو افتح الرابط التالي لإرسال الطلب.";
      const fallback = document.createElement("a");
      fallback.href = whatsappUrl;
      fallback.target = "_blank";
      fallback.rel = "noopener noreferrer";
      fallback.textContent = "فتح رسالة الطلب على واتساب";
      fallback.className = "contact-whatsapp-fallback";
      status.appendChild(document.createElement("br"));
      status.appendChild(fallback);
    }
  });
});
