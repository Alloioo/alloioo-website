// The site has no server, so the form hands the message to WhatsApp or the person's email app.
// Nothing is stored or sent anywhere else.
const form = document.querySelector<HTMLFormElement>("#message");

if (form) {
  const need = form.querySelector<HTMLSelectElement>("#need")!;
  const status = form.querySelector<HTMLElement>(".form__status")!;

  const wanted = new URLSearchParams(location.search).get("need");
  if (wanted && [...need.options].some((o) => o.value === wanted)) need.value = wanted;

  const compose = () => {
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const topic = need.selectedOptions[0]?.text ?? "";
    return {
      topic,
      text: `Hello Alloioo, my name is ${value("name")}.\nI need: ${topic}\n\n${value("message")}\n\nReply to: ${value("reply")}`,
    };
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const url = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(compose().text)}`;
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    else location.href = url;
    status.textContent = "WhatsApp is opening. Press send there to finish.";
  });

  form.querySelector(".form__email")!.addEventListener("click", () => {
    if (!form.reportValidity()) return;
    const { topic, text } = compose();
    location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(`Website message: ${topic}`)}&body=${encodeURIComponent(text)}`;
    status.textContent = "Your email app is opening. Press send there to finish.";
  });
}
