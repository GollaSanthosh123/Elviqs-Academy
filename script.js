/* =====================================================
   ELVIQ'S ACADEMY - WEBSITE JAVASCRIPT
   ===================================================== */

/* MOBILE NAVIGATION */
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => navigation.classList.toggle("active"));
    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => navigation.classList.remove("active"));
    });
}

/* INTERNSHIP APPLY BUTTONS */
function getApplicationDomain(formName) {
    const domains = {
        dataAnalytics: "Data Analytics",
        dataScience: "Data Science",
        generativeAI: "Generative AI",
        aiMl: "AI & ML",
        fullStack: "Full Stack Development",
        python: "Python Development",
        java: "Java Development",
        businessIntelligence: "Cloud Computing",
        cloud: "Cloud Computing"
    };
    return domains[formName] || formName;
}

function openForm(formName) {
    const domain = getApplicationDomain(formName);
    if (!domain) {
        alert("Please select a valid internship domain.");
        return;
    }
    window.location.href = "application.html?domain=" + encodeURIComponent(domain);
}

document.querySelectorAll("[data-form]").forEach(button => {
    button.addEventListener("click", event => {
        event.preventDefault();
        openForm(button.dataset.form);
    });
});

/* WHATSAPP */
document.querySelectorAll("[data-whatsapp]").forEach(button => {
    button.addEventListener("click", event => {
        event.preventDefault();
        const link = ELVIQ_LINKS.whatsapp;
        if (!link || !link.trim() || link.includes("YOUR_WHATSAPP")) {
            alert("The Elviq's Academy WhatsApp group link will be available soon.");
            return;
        }
        window.open(link, "_blank", "noopener");
    });
});

/* EMAIL */
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    if (ELVIQ_LINKS.email && !ELVIQ_LINKS.email.includes("YOUR_EMAIL")) {
        link.href = "mailto:" + ELVIQ_LINKS.email;
    }
});

/* SOCIAL LINKS */
document.querySelectorAll("[data-linkedin]").forEach(button => {
    button.addEventListener("click", event => {
        event.preventDefault();
        const link = ELVIQ_LINKS.linkedin;
        if (!link || !link.trim() || link.includes("YOUR_LINKEDIN")) {
            alert("LinkedIn link will be available soon.");
            return;
        }
        window.open(link, "_blank", "noopener");
    });
});

document.querySelectorAll("[data-instagram]").forEach(button => {
    button.addEventListener("click", event => {
        event.preventDefault();
        const link = ELVIQ_LINKS.instagram;
        if (!link || !link.trim() || link.includes("YOUR_INSTAGRAM")) {
            alert("Instagram link will be available soon.");
            return;
        }
        window.open(link, "_blank", "noopener");
    });
});

/* FEEDBACK FORM - existing workflow preserved */
const feedbackForm = document.querySelector("#feedback form");
if (feedbackForm) {
    feedbackForm.addEventListener("submit", async event => {
        event.preventDefault();
        const submitButton = feedbackForm.querySelector(".feedback-submit");
        const originalText = submitButton.textContent;
        submitButton.textContent = "Submitting...";
        submitButton.disabled = true;

        try {
            const response = await fetch(feedbackForm.action, {
                method: "POST",
                body: new FormData(feedbackForm),
                headers: { "Accept": "application/json" }
            });
            if (!response.ok) throw new Error("Feedback submission failed");
            feedbackForm.reset();
            submitButton.textContent = "Feedback Submitted ✓";
            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2500);
        } catch (error) {
            console.error("Feedback submission error:", error);
            submitButton.textContent = "Try Again";
            submitButton.disabled = false;
            alert("Unable to submit feedback. Please try again.");
        }
    });
}

console.log("Elviq's Academy website loaded successfully.");
