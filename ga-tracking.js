document.addEventListener("click", function (e) {
  var link = e.target.closest('a[href^="tel:"]');
  if (!link || typeof gtag !== "function") return;
  gtag("event", "phone_call_click", {
    phone_number: link.getAttribute("href").replace("tel:", ""),
    page_path: location.pathname
  });
});
