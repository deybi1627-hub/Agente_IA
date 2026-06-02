import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router";
import { describe, it, expect } from "vitest";
import RegisterForm from "../features/auth/components/RegisterForm";
import { AuthProvider } from "../features/auth/context/AuthContext";

function renderRegisterForm() {
  return render(
    <BrowserRouter>
      <AuthProvider>
        <RegisterForm />
      </AuthProvider>
    </BrowserRouter>
  );
}

describe("RegisterForm", () => {
  it("shows error when submitting empty form", async () => {
    renderRegisterForm();
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: /create account/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/required/i);
  });

  it("shows error when password is too short", async () => {
    renderRegisterForm();
    const user = userEvent.setup();

    await user.type(screen.getByPlaceholderText(/jane/i), "Test User");
    await user.type(screen.getByPlaceholderText(/you@/i), "test@gmail.com");
    await user.type(screen.getByPlaceholderText("••••••••"), "ab");
    await user.click(screen.getByRole("button", { name: /create account/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/at least 6/i);
  });

  it("has required aria attributes", () => {
    renderRegisterForm();

    expect(screen.getByRole("form", { name: /registration/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/jane/i)).toHaveAttribute("aria-required", "true");
    expect(screen.getByPlaceholderText(/you@/i)).toHaveAttribute("aria-required", "true");
    expect(screen.getByPlaceholderText("••••••••")).toHaveAttribute("aria-required", "true");
  });
});
