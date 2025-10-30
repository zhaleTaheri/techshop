import { render, screen } from "@testing-library/react";
import ProductCard from "@/src/components/features/products/ProductCard";
import { Product } from "@/src/types";

jest.mock("@/store/cartStore", () => ({
  useCartStore: () => ({
    addItem: jest.fn(),
  }),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href }: any) => <a href={href}>{children}</a>,
}));

describe("ProductCard Component", () => {
  const mockProduct: Product = {
    id: 1,
    name: "Test Product",
    price: 99.99,
    description: "This is a test product",
    rating: 4.5,
    stock: 10,
  };

  it("renders product information correctly", () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("This is a test product")).toBeInTheDocument();
    expect(screen.getByText("$99.99")).toBeInTheDocument();
  });

  it("displays stock warning for low stock items", () => {
    const lowStockProduct = { ...mockProduct, stock: 5 };
    render(<ProductCard product={lowStockProduct} />);

    expect(screen.getByText("Only 5 left")).toBeInTheDocument();
  });
});
