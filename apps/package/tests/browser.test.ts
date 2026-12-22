const loadBrowserEntry = async (attributes: Record<string, string>) => {
  const script = document.createElement("script");
  Object.entries(attributes).forEach(([name, value]) =>
    script.setAttribute(name, value),
  );
  const currentScript = vi
    .spyOn(document, "currentScript", "get")
    .mockReturnValue(script);
  vi.resetModules();
  await import("../src/browser");
  currentScript.mockReturnValue(null);
};

describe("script tag entry", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.removeAttribute("style");
    document.body.removeAttribute("inert");
  });

  it("initializes from data-deadline when the page is still loading", async () => {
    const readyState = vi
      .spyOn(document, "readyState", "get")
      .mockReturnValue("loading");
    await loadBrowserEntry({ "data-deadline": "2020-01-01" });
    expect(document.body.style.opacity).toBe("");
    readyState.mockReturnValue("interactive");
    document.dispatchEvent(new Event("DOMContentLoaded"));
    expect(document.body.style.opacity).toBe("0");
  });

  it("exposes globals and stays idle without data-deadline", async () => {
    await loadBrowserEntry({});
    expect((window as any).Vanisher).toBeDefined();
    expect((window as any).createVanisher).toBeDefined();
    expect(document.body.style.opacity).toBe("");
  });

  it("reports an invalid data-deadline without throwing", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    await loadBrowserEntry({ "data-deadline": "nope" });
    expect(error).toHaveBeenCalled();
    expect(document.body.style.opacity).toBe("");
  });

  it("fades only the element named by data-target", async () => {
    document.body.innerHTML = '<p id="promo"></p>';
    const promo = document.body.firstElementChild as HTMLElement;
    document.querySelector = Document.prototype.querySelector;
    await loadBrowserEntry({
      "data-deadline": "2020-01-01",
      "data-target": "#promo",
    });
    expect(promo.style.opacity).toBe("0");
    expect(document.body.style.opacity).toBe("");
  });

  it("leaves the page untouched when data-target matches nothing", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    document.querySelector = Document.prototype.querySelector;
    await loadBrowserEntry({
      "data-deadline": "2020-01-01",
      "data-target": "#missing",
    });
    expect(document.body.style.opacity).toBe("");
    expect(warn).toHaveBeenCalledWith("Vanisher: Target element not found");
  });
});
