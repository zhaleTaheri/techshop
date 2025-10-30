import { renderHook, act } from "@testing-library/react";
import { useCartStore } from "@/src/store/cartStore";
import { Product } from "@/src/types";

describe("Cart Store", () => {
  const mockProduct: Product = {
    id: 1,
    name: "Test Product",
    price: 99.99,
    description: "Test description",
  };

  beforeEach(() => {
    const { result } = renderHook(() => useCartStore());
    act(() => {
      result.current.clearCart();
    });
  });

  it("adds item to cart", () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.addItem(mockProduct);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].id).toBe(1);
    expect(result.current.items[0].quantity).toBe(1);
  });

  it("increases quantity when adding existing item", () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.addItem(mockProduct);
      result.current.addItem(mockProduct);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
  });

  it("removes item from cart", () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.addItem(mockProduct);
      result.current.removeItem(mockProduct.id);
    });

    expect(result.current.items).toHaveLength(0);
  });

  it("updates item quantity", () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.addItem(mockProduct);
      result.current.updateQuantity(mockProduct.id, 5);
    });

    expect(result.current.items[0].quantity).toBe(5);
  });

  it("calculates total price correctly", () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.addItem(mockProduct);
      result.current.addItem({ ...mockProduct, id: 2, price: 50 });
    });

    expect(result.current.getTotalPrice()).toBe(149.99);
  });

  it("calculates total items correctly", () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.addItem(mockProduct);
      result.current.addItem(mockProduct);
      result.current.addItem({ ...mockProduct, id: 2 });
    });

    expect(result.current.getTotalItems()).toBe(3);
  });

  it("clears cart", () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.addItem(mockProduct);
      result.current.addItem({ ...mockProduct, id: 2 });
      result.current.clearCart();
    });

    expect(result.current.items).toHaveLength(0);
  });
});
