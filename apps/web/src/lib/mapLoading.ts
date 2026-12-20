/** A failed dynamic import is cached by the browser for this page. Leave
 * the itinerary usable and offer an explicit reload if the connection returns. */
export function showMapError(canvas: HTMLElement) {
  if (canvas.querySelector(".map-retry")) return;
  const notice = document.createElement("div");
  notice.className = "map-retry";
  notice.setAttribute("role", "status");
  notice.textContent = document.body.dataset.mapError!;
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = document.body.dataset.reload!;
  button.addEventListener("click", () => location.reload());
  notice.append(button);
  canvas.append(notice);
}

export function mapWhenVisible(canvas: HTMLElement | null, init: () => Promise<void>) {
  if (!canvas) return;
  const start = () => init().catch(() => showMapError(canvas));
  if (!("IntersectionObserver" in window)) {
    void start();
    return;
  }
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    void start();
  }, { rootMargin: "200px 0px" });
  observer.observe(canvas);
}
