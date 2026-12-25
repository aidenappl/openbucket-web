import { Monitor } from "@aidenappleby/monitor-js";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  monitor,
  normaliseRoute,
  reportError,
} from "@/services/monitor.service";

describe("normaliseRoute", () => {
  const cases: [string, string][] = [
    ["/", "/"],
    ["", "/"],
    ["/?folder=a/b/", "/"],
    ["/sessions", "/sessions"],
    ["/admin/users/", "/admin/users"],
    ["/object", "/object/[...object]"],
    ["/object/photos/2026/secret.png", "/object/[...object]"],
    ["/object/a.txt?x=1#y", "/object/[...object]"],
  ];
  cases.forEach(([path, want]) => {
    it(`${JSON.stringify(path)} → ${want}`, () => {
      expect(normaliseRoute(path)).toBe(want);
    });
  });
});

describe("browser monitor", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, "", "/");
  });

  it("adds the route template to every event, keeping the event's own data", () => {
    const base = vi
      .spyOn(Monitor.prototype, "emit")
      .mockImplementation(() => {});
    window.history.replaceState(null, "", "/object/private/key.png");
    monitor!.warn("test.event", { data: { foo: 1 } });
    expect(base).toHaveBeenCalledWith("test.event", "warn", {
      data: { route: "/object/[...object]", foo: 1 },
    });
  });

  it("reportError sends the message, type, stack and digest", () => {
    const base = vi
      .spyOn(Monitor.prototype, "emit")
      .mockImplementation(() => {});
    const err = Object.assign(new TypeError("boom"), { digest: "abc123" });
    reportError("client.error.boundary", err);
    expect(base).toHaveBeenCalledTimes(1);
    const [name, level, opts] = base.mock.calls[0];
    expect(name).toBe("client.error.boundary");
    expect(level).toBe("error");
    expect(opts?.data).toMatchObject({
      route: "/",
      message: "boom",
      error_type: "TypeError",
      digest: "abc123",
    });
    expect(typeof opts?.data?.stack).toBe("string");
  });

  it("reportError copes with a non-Error value", () => {
    const base = vi
      .spyOn(Monitor.prototype, "emit")
      .mockImplementation(() => {});
    reportError("client.error.caught", "plain string");
    expect(base.mock.calls[0][2]?.data).toMatchObject({
      message: "plain string",
    });
  });
});
