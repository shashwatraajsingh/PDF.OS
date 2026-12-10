import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DropZone } from "../components/DropZone";

afterEach(cleanup);

describe("PDF file picker", () => {
  it("opens from a button and accepts a .pdf file without a MIME type", () => {
    const onFiles = vi.fn();
    const { container } = render(<DropZone accept=".pdf" onFiles={onFiles} />);
    const input = container.querySelector("input")!;
    const pick = vi.spyOn(input, "click");
    fireEvent.click(screen.getByRole("button", { name: /browse/i }));
    expect(pick).toHaveBeenCalledOnce();

    const file = new File(["%PDF-1.7"], "scan.PDF");
    fireEvent.change(input, { target: { files: [file] } });
    expect(onFiles).toHaveBeenCalledExactlyOnceWith([file]);
  });

  it("rejects a known non-PDF type even if the filename ends in .pdf", () => {
    const onFiles = vi.fn();
    render(<DropZone accept=".pdf" onFiles={onFiles} />);
    fireEvent.drop(screen.getByRole("button", { name: /browse/i }), {
      dataTransfer: { files: [new File(["text"], "scan.pdf", { type: "text/plain" })] },
    });
    expect(screen.getByText("Please select a valid PDF file.")).toBeVisible();
    expect(onFiles).not.toHaveBeenCalled();
  });
});
