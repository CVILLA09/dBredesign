import "@testing-library/jest-dom";
import React from "react";
import { vi } from "vitest";

// Simple mock so Next/Image works in Vitest + JSDOM
vi.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) =>
    React.createElement("img", props),
}));
