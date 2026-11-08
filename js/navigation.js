const button = document.querySelector(".menu-button");
const list = document.querySelector("#primary-nav");
const nav = document.querySelector("nav[aria-label='Primary navigation']");

// 1. Progressively enhance: only run if both elements exist (JS available).
//    Add .nav-narrow class to <nav> to activate CSS narrow-state rules.
//    Set initial ARIA state: button expanded=false, list hidden via CSS.
if (button && list && nav) {
    nav.classList.add("nav-narrow");
    button.hidden = false;            // Reveal button (was hidden in HTML for no-JS)
    button.setAttribute("aria-expanded", "false");
    list.setAttribute("aria-expanded", "false");
    // Ensure list is hidden initially in narrow state (CSS handles via [aria-expanded="false"])
}

// 2. State synchronization function: single source of truth for expanded/collapsed.
//    Updates both button's aria-expanded and list's aria-expanded attributes.
//    CSS attribute selectors ([aria-expanded="true/false"]) control visibility.
function syncNavigationState(isExpanded) {
    if (!button || !list) return;
    button.setAttribute("aria-expanded", isExpanded ? "true" : "false");
    list.setAttribute("aria-expanded", isExpanded ? "true" : "false");
}

// 3. Click handler: toggle expanded state on button activation.
//    Uses native button click event (works with Enter/Space/pointer).
//    Delegates to syncNavigationState for consistent attribute updates.
function handleButtonClick() {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    syncNavigationState(!isExpanded);
}

if (button) {
    button.addEventListener("click", handleButtonClick);
}

// 4. Escape key handler: close menu when open, return focus to button.
//    Only acts when menu is expanded (aria-expanded="true").
//    Focus restoration ensures keyboard users don't lose their place.
function handleKeydown(event) {
    if (event.key === "Escape") {
        const isExpanded = button?.getAttribute("aria-expanded") === "true";
        if (isExpanded) {
            syncNavigationState(false);
            button.focus(); // Return focus to button per WCAG 2.4.3
        }
    }
}

// Listen on document to catch Escape even when focus is on a link inside the menu
document.addEventListener("keydown", handleKeydown);

// Optional: Close menu when a navigation link is clicked (mobile UX improvement)
// This ensures the menu collapses after selection on narrow screens.
if (list) {
    list.addEventListener("click", (event) => {
        const link = event.target.closest("a");
        if (link && button?.getAttribute("aria-expanded") === "true") {
            // Small delay allows the link navigation to initiate before collapse
            // Not strictly necessary for same-page anchors, but harmless
            syncNavigationState(false);
        }
    });
}
