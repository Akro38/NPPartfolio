// COPY BUTTONS
const copyButtons = document.querySelectorAll(".mini-copy");
const toast = document.getElementById("toast");

copyButtons.forEach(btn => {
    btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-copy");
        const text = document.getElementById(id).innerText;
        const originalText = btn.innerText;

        await navigator.clipboard.writeText(text);

        btn.classList.add("copied");
        btn.innerText = "Copied!";

        toast.innerText = "Copied to clipboard";
        toast.classList.add("show");

        setTimeout(() => {
            btn.classList.remove("copied");
            btn.innerText = originalText;
            toast.classList.remove("show");
        }, 1400);
    });
});


// CHARACTER COUNT
const messageInput = document.getElementById("messageInput");
const charCount = document.getElementById("charCount");

messageInput.addEventListener("input", () => {
    const length = messageInput.value.length;
    charCount.textContent = `${length} / 300`;
});


// FAKE FORM (mailto)
const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("input[type='text']").value;
    const email = form.querySelector("input[type='email']").value;
    const message = messageInput.value;

    const mailto = `mailto:your@email.com?subject=Message from ${name}&body=${message} (from ${email})`;

    window.location.href = mailto;
});