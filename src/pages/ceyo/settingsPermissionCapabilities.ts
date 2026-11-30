export type DevicePermissionKind = "notifications" | "contacts" | "location" | "microphone" | "alarms";

/** The registered Android shell ships push and reminders, not the retired assistant services. */
export function devicePermissionKinds(native: boolean): readonly DevicePermissionKind[] {
  return native ? ["notifications", "alarms"] : ["notifications", "contacts", "location", "microphone"];
}