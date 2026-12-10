const phoneButton = document.querySelector("[data-copy-phone]");
const copyStatus = document.querySelector("#phone-copy-status");

phoneButton?.addEventListener("click", async () => {
  if (!copyStatus) {
    return;
  }

  try {
    await navigator.clipboard.writeText(phoneButton.dataset.copyPhone);
    copyStatus.textContent = "Numéro copié dans le presse-papiers.";
  } catch {
    copyStatus.textContent = "La copie du numéro a échoué. Réessayez.";
  }

  copyStatus.hidden = false;
});
