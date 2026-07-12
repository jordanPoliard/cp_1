document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("feedback-form");
    const feedbackDisplay = document.getElementById("feedback-display");
    const tooltip = document.getElementById("tooltip");
    const pageBackground = document.getElementById("page-background");

    form.addEventListener("input", function (event) {
        const field = event.target;
        const counter = document.getElementById(field.id + "-count");
        if (counter) {
            const len = field.value.length;
            counter.textContent = len + (len === 1 ? " character" : " characters");
        }
    });

    form.addEventListener("mouseover", function (event) {
        const text = event.target.getAttribute("data-tooltip");
        if (text) {
            const rect = event.target.getBoundingClientRect();
            tooltip.textContent = text;
            tooltip.style.left = rect.left + "px";
            tooltip.style.top = (rect.bottom + 6) + "px";
            tooltip.classList.remove("tooltip-hidden");

        }
    });

    form.addEventListener("mouseout", function () {
        tooltip.classList.add("tooltip-hidden");
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const comments = document.getElementById("comments");

        let isValid = true;

        function setError(field, message) {
            document.getElementById(field.id + "-error").textContent = message;
            if (message) isValid = false;
        }

        setError(name, "");
        setError(email, "");
        setError(comments, "");

        if (name.value.trim() === "") setError(name, "Name is required.");
        if (email.value.trim() === "") setError(email, "Email is required.");
        if (comments.value.trim() === "") setError(comments, "Comments are required.");

        if (isValid) {
            addFeedbackEntry(name.value, email.value, comments.value);
            form.reset();
            document.querySelectorAll(".char-count").forEach(counter => counter.textContent = "0 characters");
        }
    });


    function addFeedbackEntry(name, email, comments) {
        const entry = document.createElement("div");
        entry.className = "feedback-entry";

        const nameElem = document.createElement("h3");
        nameElem.textContent = name;

        const emailElem = document.createElement("div");
        emailElem.className = "meta";
        emailElem.textContent = email;

        const commentsElem = document.createElement("p");
        commentsElem.textContent = comments;

        entry.append(nameElem, emailElem, commentsElem);
        feedbackDisplay.append(entry);
    }

    // Demonstrates event propagation: stopPropagation on the form prevents the
    // click from bubbling up to the page-background listener below.
    form.addEventListener("click", function (event) {
        event.stopPropagation();
    });

    pageBackground.addEventListener("click", function () {
        console.log("Background clicked - form events not triggered");
    });
});

