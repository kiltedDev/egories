import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

describe("smoke", () => {
	it("renders a DOM node via React Testing Library", () => {
		render(<div>hello</div>);
		expect(screen.getByText("hello")).toBeDefined();
	});
});
