// feeds the pointer's position to every .glow-card, whose css paints a soft
// blue light under it (see global.css). mouse only: on touch there's no hover.

/** makes the light of each .glow-card on the page follow the mouse. */
export function bindCardGlow() {
	if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
	document.querySelectorAll<HTMLElement>(".glow-card").forEach((card) => {
		card.addEventListener("pointermove", (event) => {
			const box = card.getBoundingClientRect();
			card.style.setProperty("--glow-x", `${event.clientX - box.left}px`);
			card.style.setProperty("--glow-y", `${event.clientY - box.top}px`);
		});
	});
}
