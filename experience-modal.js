const dialogs = [...document.querySelectorAll("dialog[data-experience-dialog]")];
const openButtons = [...document.querySelectorAll("[data-open-experience]")];

if (dialogs.length === 0 || openButtons.length !== dialogs.length) {
  throw new Error("Les fenêtres d'expérience et leurs boutons d'ouverture ne correspondent pas.");
}

for (const openButton of openButtons) {
  const dialogId = openButton.getAttribute("aria-controls");
  const dialog = dialogId ? document.getElementById(dialogId) : null;
  const closeButton = dialog?.querySelector("[data-close-experience]");

  if (
    !(openButton instanceof HTMLButtonElement) ||
    !(dialog instanceof HTMLDialogElement) ||
    !dialogs.includes(dialog) ||
    !(closeButton instanceof HTMLButtonElement)
  ) {
    throw new Error("Les éléments d'une fenêtre d'expérience sont introuvables.");
  }

  openButton.addEventListener("click", () => {
    if (!dialog.open) {
      dialog.showModal();
    }
  });

  closeButton.addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) {
      return;
    }

    const bounds = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;

    if (clickedOutside) {
      dialog.close();
    }
  });
}

document.addEventListener("keydown", (event) => {
  const openDialog = dialogs.find((dialog) => dialog.open);

  if (event.key === "Escape" && openDialog) {
    event.preventDefault();
    openDialog.close();
  }
});
