import { formatPrice, debounce, cn } from "@/src/lib/utils";

describe("Utils Functions", () => {
  describe("formatPrice", () => {
    it("formats price correctly", () => {
      expect(formatPrice(99.99)).toBe("$99.99");
      expect(formatPrice(1234.56)).toBe("$1,234.56");
      expect(formatPrice(0)).toBe("$0.00");
    });
  });

  describe("cn (className merger)", () => {
    it("merges class names correctly", () => {
      const result = cn("text-red-500", "bg-blue-500");
      expect(result).toContain("text-red-500");
      expect(result).toContain("bg-blue-500");
    });

    it("handles conditional classes", () => {
      const result = cn("base-class", false && "hidden", "visible");
      expect(result).toContain("base-class");
      expect(result).toContain("visible");
      expect(result).not.toContain("hidden");
    });
  });

  describe("debounce", () => {
    jest.useFakeTimers();

    it("delays function execution", () => {
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn();
      expect(mockFn).not.toHaveBeenCalled();

      jest.advanceTimersByTime(300);
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it("cancels previous calls", () => {
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn();
      debouncedFn();
      debouncedFn();

      jest.advanceTimersByTime(300);
      expect(mockFn).toHaveBeenCalledTimes(1);
    });
  });
});
