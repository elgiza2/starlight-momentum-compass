import { describe, expect, it } from "vitest";
import { devicePermissionKinds } from "./settingsPermissionCapabilities";

describe("registered device permissions", () => {
  it("offers only notifications and exact alarms in the Android shell", () => {
    expect(devicePermissionKinds(true)).toEqual(["notifications", "alarms"]);
  });

  it("keeps browser permission requests separate from Android settings", () => {
    expect(devicePermissionKinds(false)).toEqual(["notifications", "contacts", "location", "microphone"]);
  });
});