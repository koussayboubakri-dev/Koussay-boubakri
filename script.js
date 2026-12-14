document.addEventListener("DOMContentLoaded", () => {
  const printBtn = document.getElementById("toggle-print-cv");
  const editBtn = document.getElementById("toggle-edit-mode");
  const copyBtn = document.getElementById("copy-cv-text");
  const chips = document.querySelectorAll(".chip[data-focus]");
  const targets = document.querySelectorAll(".focus-target");
  const toast = document.getElementById("status-toast");

  let isEditing = false;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.textContent = "";
    }, 3000);
  }

  // Toggle compact 1-page layout and open print dialog
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      document.body.classList.add("one-page-print");
      showToast("Prepared compact 1-page print layout");
      window.print();
    });
  }

  // Toggle inline editing for contact info or personal fields
  if (editBtn) {
    editBtn.addEventListener("click", () => {
      isEditing = !isEditing;
      editBtn.classList.toggle("active", isEditing);
      editBtn.textContent = isEditing ? "Done Editing" : "Edit Contact / Details";

      const editables = document.querySelectorAll(".editable-hint, .name, .headline, .org");
      editables.forEach((el) => {
        el.setAttribute("contenteditable", isEditing ? "true" : "false");
        el.classList.toggle("editable-active", isEditing);
      });

      showToast(
        isEditing
          ? "Inline editing enabled — click any highlighted text to edit"
          : "Editing locked"
      );
    });
  }

  // Filter / highlight sections by focus area
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const selected = chip.getAttribute("data-focus");
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      targets.forEach((section) => {
        const tags = (section.getAttribute("data-tags") || "").split(/\s+/);
        const matches = selected === "all" || tags.includes(selected);
        section.classList.toggle("dimmed", selected !== "all" && !matches);
        section.classList.toggle("highlighted", selected !== "all" && matches);
      });
    });
  });

  // Copy clean plain-text version of the CV
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const mainEl = document.querySelector(".page-wrapper");
      if (!mainEl) return;
      const text = mainEl.innerText.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast("CV text copied to clipboard");
      } catch {
        showToast("Could not copy automatically — select text manually");
      }
    });
  }
});
