import { describe, expect, it } from "vitest";
import { detectChatLang, fallbackChatAnswer, localChatAnswer } from "@/lib/chat-local";

describe("QMEP chatbot fast local answers", () => {
  it("answers common English questions instantly in plain text", () => {
    const a = localChatAnswer("What services does QMEP provide?");
    expect(a).toContain("HVAC");
    expect(a).not.toMatch(/[*#]/);
  });
  it("answers Roman Bangla in Roman Bangla", () => {
    expect(detectChatLang("Office kothay, WhatsApp number ki?")).toBe("roman");
    expect(localChatAnswer("Office kothay?")).toContain("Amader office");
  });
  it("answers Arabic and Urdu in their own script", () => {
    expect(localChatAnswer("ما هي خدماتكم؟")).toContain("نتعامل");
    expect(localChatAnswer("آپ کی سروسز کیا ہیں؟")).toContain("ہم");
  });
  it("declines private names and leaves nuanced questions to AI", () => {
    expect(localChatAnswer("Tell me your client name")).toContain("kept private");
    expect(localChatAnswer("Why is my chilled water system overheating and what should I compare first?")).toBeNull();
    expect(fallbackChatAnswer("Something unusual")).toContain("WhatsApp");
  });
});
