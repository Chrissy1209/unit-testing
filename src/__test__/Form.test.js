import { render, screen, fireEvent } from "@testing-library/react";
import Form from "../components/Form";

describe("Form Component", () => {
  test("renders form with initial values", () => {
    render(<Form onSubmit={() => {}} />);
    const userNameInput = screen.getByLabelText("User Name");
    const emailInput = screen.getByLabelText("Email");
    const submitButton = screen.getByRole("button", { name: "Submit" });

    expect(userNameInput).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(submitButton).toBeInTheDocument();
  });

  test("allows user to enter username and email", async () => {
    // const user = userEvent.setup();
    render(<Form onSubmit={() => {}} />);

    const userNameInput = screen.getByLabelText("User Name");
    const emailInput = screen.getByLabelText("Email");

    fireEvent.change(userNameInput, { target: { value: "testuser" } });
    fireEvent.change(emailInput, { target: { value: "XXX@gmail.com" } });
    // 使用 userEvent 來模擬用戶輸入
    // await user.type(userNameInput, "testuser");
    // await user.type(emailInput, "XXX@gmail.com");

    expect(userNameInput).toHaveValue("testuser");
    expect(emailInput.value).toBe("XXX@gmail.com");
  });

  test("calls onSubmit whit correct data when form is submitted", () => {
    const mockSubmit = jest.fn();
    render(<Form onSubmit={mockSubmit} />);

    const userNameInput = screen.getByLabelText("User Name");
    const emailInput = screen.getByLabelText("Email");
    const submitButton = screen.getByRole("button", { name: "Submit" });

    fireEvent.change(userNameInput, { target: { value: "testuser" } });
    fireEvent.change(emailInput, { target: { value: "email.com" } });
    fireEvent.click(submitButton);

    expect(mockSubmit).toHaveBeenCalledWith({
      userName: "testuser",
      email: "email.com",
    });
  });

  test("does not submit form with fields are empty", () => {
    const mockSubmit = jest.fn();
    render(<Form onSubmit={mockSubmit} />);

    const submitButton = screen.getByRole("button", { name: "Submit" });
    fireEvent.click(submitButton);

    expect(mockSubmit).not.toHaveBeenCalled();
  });
});
