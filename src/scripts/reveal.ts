// scroll reveals for the home page's simple version (mostly mobile): each
// [data-reveal] rises softly the first time it enters the screen, and the ones
// that enter together go one after another. the hidden state only exists once
// this script is running (data-reveal-ready, see global.css): with no js, or
// with reduced motion, everything is visible from the start.
const StaggerMs = 70;

/** shows an element with its entrance, and forgets about it once it's done. */
function show(el: HTMLElement, order: number) {
	el.style.setProperty("--reveal-delay", `${order * StaggerMs}ms`);
	el.classList.add("is-in");
	// without the attribute, the element gets its own hover transitions back.
	el.addEventListener("transitionend", (event) => {
		if (event.target === el) el.removeAttribute("data-reveal");
	});
}

/** starts watching every [data-reveal] on the page. does nothing with the animated scene. */
export function revealOnScroll() {
	const root = document.documentElement;
	if (root.dataset.scene === "on" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	const observer = new IntersectionObserver(
		(entries) => {
			entries
				.filter((entry) => entry.isIntersecting || entry.boundingClientRect.top < 0)
				.forEach((entry, order) => {
					observer.unobserve(entry.target);
					show(entry.target as HTMLElement, order);
				});
		},
		{ rootMargin: "0px 0px -8% 0px" },
	);

	document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
		// what's already on screen stays as it is: hiding it now would be a flicker.
		if (el.getBoundingClientRect().top < window.innerHeight) {
			el.classList.add("is-in");
			el.removeAttribute("data-reveal");
		} else observer.observe(el);
	});
	root.dataset.revealReady = "";
}
