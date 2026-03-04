import { fireEvent, render, screen } from "@testing-library/react";
import { TopControls } from "./TopControls";
import { SettingsProvider } from "@/contexts/SettingsContext";

describe("TopControls", () => {
  it("renders gear button for settings", () => {
    render(
      <SettingsProvider>
        <TopControls />
      </SettingsProvider>
    );

    expect(screen.getByRole("button", { name: /open settings/i })).toBeInTheDocument();
  });

  it("opens settings overlay and renders settings sections", async () => {
    render(
      <SettingsProvider>
        <TopControls />
      </SettingsProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /open settings/i }));

    expect(await screen.findByRole("heading", { name: /settings/i })).toBeInTheDocument();
    expect(screen.getByText(/^Appearance$/i)).toBeInTheDocument();
    expect(screen.getByText(/^Language$/i)).toBeInTheDocument();
  });
});
