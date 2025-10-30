"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import Button from "@/src/components/ui/Button";
import Input from "@/src/components/ui/Input";

interface FilterSidebarProps {
  onFilterChange: (filters: FilterState) => void;
}

interface FilterState {
  minPrice: number;
  maxPrice: number;
  category: string;
  sortBy: string;
}

export default function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [filters, setFilters] = useState<FilterState>({
    minPrice: 0,
    maxPrice: 1000,
    category: "all",
    sortBy: "name",
  });

  const categories = [
    "All",
    "Electronics",
    "Audio",
    "Gaming",
    "Smart Home",
    "Accessories",
  ];

  const sortOptions = [
    { value: "name", label: "Name (A-Z)" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "rating", label: "Rating" },
  ];

  const handleApplyFilters = () => {
    onFilterChange(filters);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
      <div className="flex items-center gap-2 mb-6">
        <SlidersHorizontal className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-bold text-gray-900">Filters</h2>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Price Range
        </label>
        <div className="space-y-3">
          <Input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={filters.maxPrice}
            onChange={(e) =>
              setFilters({ ...filters, maxPrice: Number(e.target.value) })
            }
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>${filters.minPrice}</span>
            <span>${filters.maxPrice}</span>
          </div>
        </div>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Category
        </label>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center cursor-pointer group">
              <Input
                type="radio"
                name="category"
                value={cat.toLowerCase()}
                checked={filters.category === cat.toLowerCase()}
                onChange={(e) =>
                  setFilters({ ...filters, category: e.target.value })
                }
                className="w-4 h-4 text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-2 text-gray-700 group-hover:text-primary-600 transition-colors">
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Sort By
        </label>
        <select
          value={filters.sortBy}
          onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <Button onClick={handleApplyFilters} className="w-full">
        Apply Filters
      </Button>
    </div>
  );
}
