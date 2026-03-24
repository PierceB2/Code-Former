// FORM POPUP SCRIPT FOR WIX + 123 FORM BUILDER

function createFormPopup(formURL) {

  if (document.getElementById("formPopupOverlay")) return;

  const overlay = document.createElement("div");
  overlay.id = "formPopupOverlay";

  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.background = "rgba(0,0,0,0.6)";
  overlay.style.display = "flex";
  overlay.style.alignItems = "center";
  overlay.style.justifyContent = "center";
  overlay.style.zIndex = "9999";

  const modal = document.createElement("div");

  modal.style.width = "90%";
  modal.style.maxWidth = "850px";
  modal.style.height = "85vh";
  modal.style.background = "#fff";
  modal.style.borderRadius = "16px";
  modal.style.position = "relative";
  modal.style.overflow = "hidden";

  const closeBtn = document.createElement("button");

  closeBtn.innerHTML = "×";
  closeBtn.style.position = "absolute";
  closeBtn.style.top = "10px";
  closeBtn.style.right = "12px";
  closeBtn.style.width = "36px";
  closeBtn.style.height = "36px";
  closeBtn.style.border = "none";
  closeBtn.style.borderRadius = "50%";
  closeBtn.style.background = "rgba(0,0,0,0.7)";
  closeBtn.style.color = "#fff";
  closeBtn.style.fontSize = "18px";
  closeBtn.style.cursor = "pointer";

  closeBtn.onclick = () => overlay.remove();

  const iframe = document.createElement("iframe");

  iframe.src = "https://form.123formbuilder.com/YOUR-FORM-LINK";
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "0";

  modal.appendChild(closeBtn);
  modal.appendChild(iframe);
  overlay.appendChild(modal);

  overlay.onclick = (e) => {
    if (e.target === overlay) overlay.remove();
  };

  document.body.appendChild(overlay);
}


// BUTTON FUNCTION
function open123Form() {
  createFormPopup("https://manage.wix.com/dashboard/b64cc68e-3195-43d0-addb-02f5d1ce3733/app/12aacf69-f3fb-5334-2847-e00a8f13c12f?referralInfo=sidebar");
}
