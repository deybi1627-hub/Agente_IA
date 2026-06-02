import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router";
import { describe, it, expect } from "vitest";
import LoginForm from "../features/auth/components/LoginForm";
import { AuthProvider } from "../features/auth/context/AuthContext";

function renderLoginForm() {
  return render(
    <BrowserRouter>
      <AuthProvider>
        <LoginForm />
      </AuthProvider>
    </BrowserRouter>
  );
}

describe("LoginForm", () => {
  it("shows error when submitting empty form", async () => {
    renderLoginForm();
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: /sign in/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/required/i);
  });

  it("shows error on invalid credentials (API rejection)", async () => {
    renderLoginForm();
    const user = userEvent.setup();

    await user.type(screen.getByPlaceholderText(/you@/i), "bad@example.com");
    await user.type(screen.getByPlaceholderText("••••••••"), "wrong");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    // API call will fail because there's no server — the catch sets the error
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/invalid/i);
  });

  it("has required aria attributes", () => {
    renderLoginForm();

    expect(screen.getByRole("form", { name: /login/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/you@/i)).toHaveAttribute("aria-required", "true");
    expect(screen.getByPlaceholderText("••••••••")).toHaveAttribute("aria-required", "true");
  });
});
