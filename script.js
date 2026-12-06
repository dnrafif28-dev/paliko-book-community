document.addEventListener("click", function(e) {
    const button = e.target.closest("button");

    if (!button) return;

    const rect = button.getBoundingClientRect();

    const ripple = document.createElement("span");

    const size = Math.max(rect.width, rect.height) * 2;

    ripple.className = "ripple";

    ripple.style.width = size + "px";
    ripple.style.height = size + "px";

    ripple.style.left =
        (e.clientX - rect.left - size / 2) + "px";

    ripple.style.top =
        (e.clientY - rect.top - size / 2) + "px";

    button.appendChild(ripple);

    ripple.addEventListener("animationend", function() {
        ripple.remove();
    });
});