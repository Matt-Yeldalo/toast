import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  connect() {}

  // For now creatng toast here, while working out how I want it
  // When done will move to a separate controller and make it reusable across the app
  showToast(event) {
    const toastType = event.target.dataset.toastType || "success";
    const toast = this.buildToast({ type: toastType });
    const container = document.getElementById("toast-container");
    const toastElement = document.createElement("div");
    const closeButton = this.buildCloseButton();
    const toastSize = this.toastSize() + 1;
    console.log(document.getElementsByClassName("toast").length);
    const id = `toast-${toastSize}`;
    toastElement.id = id;
    toastElement.dataset.index = toastSize;
    toastElement.className = this.getClassNames(toast);
    toastElement.textContent = toast.message;

    const iconElement = document.createElement("i");
    iconElement.className = this.getFaIconClass(toastType);
    toastElement.prepend(iconElement);

    toastElement.appendChild(closeButton);

    toastElement.addEventListener("click", () => {
      if (toast.onClick) toast.onClick();
      if (toast.dismissible) container.removeChild(toastElement);
    });

    container.appendChild(toastElement);
  }

  handleToastClose(event) {
    const toastElement = event.target.closest(".toast");
  }

  toastSize = () => Number(document.getElementsByClassName("toast").length);

  getToasts() {
    Array.from(document.getElementsByClassName("toast"));
  }

  getFaIconClass(icon) {
    switch (icon) {
      case ("checkmark", "success"):
        return "fa-solid fa-check";
      case ("exclamation", "error", "danger"):
        return "fa-solid fa-exclamation";
      case "info":
        return "fa-solid fa-info";
      default:
        return "";
    }

    // const iconMap = {
    //   checkmark: "fa-solid fa-check",
    //   exclamation: "fa-solid fa-exclamation",
    //   info: "fa-solid fa-info",
    // };
    // return iconMap[icon] || "";
  }

  getClassNames(toast) {
    const type = `toast-${toast.type}`;
    const classNames = ["toast", type];
    if (toast.dismissible) classNames.push("dismissible");
    if (toast.position) classNames.push(toast.position);
    return classNames.join(" ");
  }

  buildCloseButton() {
    const closeButton = document.createElement("button");
    closeButton.className = "toast-close-button";
    closeButton.dataset.action = "home#handleToastClose";
    const closeIcon = document.createElement("i");
    closeIcon.className = "fa-solid fa-xmark";
    closeButton.appendChild(closeIcon);
    return closeButton;
  }

  buildToast({ type = "success", message = "This is a toast message" } = {}) {
    return {
      message: message,
      type: type,
      duration: 3000,
      dismissible: true,
      position: "top-right",
      onClick: () => console.log("Toast clicked"),
      onClose: () => console.log("Toast closed"),
      onOpen: () => console.log("Toast opened"),
      onDismiss: () => console.log("Toast dismissed"),
      onTimeout: () => console.log("Toast timed out"),
      onHover: () => console.log("Toast hovered over"),
      onUnhover: () => console.log("Toast unhovered"),
    };
  }
}
