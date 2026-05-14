import { describe, it, expect } from "vitest";
import {
  sampleShifts,
  sampleMyShifts,
  sampleConversations,
  sampleNotifications,
  sampleEarnings,
  ROLE_OPTIONS,
  SKILL_OPTIONS,
  INDUSTRY_OPTIONS,
} from "../lib/seed-data";

describe("Seed Data Integrity", () => {
  it("sampleShifts has valid entries with required fields", () => {
    expect(sampleShifts.length).toBeGreaterThan(0);
    for (const shift of sampleShifts) {
      expect(shift.id).toBeTruthy();
      expect(shift.role).toBeTruthy();
      expect(shift.employerName).toBeTruthy();
      expect(shift.payRate).toBeGreaterThan(0);
      expect(shift.duration).toBeGreaterThan(0);
      expect(shift.workersNeeded).toBeGreaterThanOrEqual(1);
      expect(shift.workersFilled).toBeLessThanOrEqual(shift.workersNeeded);
      expect(shift.status).toBe("open");
    }
  });

  it("sampleMyShifts has valid entries with non-open statuses", () => {
    expect(sampleMyShifts.length).toBeGreaterThan(0);
    for (const shift of sampleMyShifts) {
      expect(shift.id).toBeTruthy();
      expect(["accepted", "completed", "in_progress", "cancelled", "applied"]).toContain(shift.status);
    }
  });

  it("sampleConversations have required fields", () => {
    expect(sampleConversations.length).toBeGreaterThan(0);
    for (const conv of sampleConversations) {
      expect(conv.id).toBeTruthy();
      expect(conv.participantName).toBeTruthy();
      expect(conv.lastMessage).toBeTruthy();
      expect(typeof conv.unreadCount).toBe("number");
    }
  });

  it("sampleNotifications have required fields", () => {
    expect(sampleNotifications.length).toBeGreaterThan(0);
    for (const notif of sampleNotifications) {
      expect(notif.id).toBeTruthy();
      expect(notif.type).toBeTruthy();
      expect(notif.title).toBeTruthy();
      expect(notif.body).toBeTruthy();
      expect(typeof notif.read).toBe("boolean");
    }
  });

  it("sampleEarnings has valid numeric fields", () => {
    expect(typeof sampleEarnings.today).toBe("number");
    expect(typeof sampleEarnings.thisWeek).toBe("number");
    expect(typeof sampleEarnings.thisMonth).toBe("number");
    expect(sampleEarnings.totalShifts).toBeGreaterThan(0);
    expect(sampleEarnings.avgRating).toBeGreaterThan(0);
    expect(sampleEarnings.avgRating).toBeLessThanOrEqual(5);
    expect(sampleEarnings.onTimePercent).toBeGreaterThanOrEqual(0);
    expect(sampleEarnings.onTimePercent).toBeLessThanOrEqual(100);
  });

  it("ROLE_OPTIONS includes expected roles", () => {
    expect(ROLE_OPTIONS).toContain("Server");
    expect(ROLE_OPTIONS).toContain("Cashier");
    expect(ROLE_OPTIONS).toContain("Bank Teller");
    expect(ROLE_OPTIONS).toContain("Event Staff");
    expect(ROLE_OPTIONS.length).toBeGreaterThan(5);
  });

  it("SKILL_OPTIONS has unique IDs", () => {
    const ids = SKILL_OPTIONS.map((s) => s.id);
    const uniqueIds = new Set(ids);
    expect(ids.length).toBe(uniqueIds.size);
  });

  it("INDUSTRY_OPTIONS is non-empty", () => {
    expect(INDUSTRY_OPTIONS.length).toBeGreaterThan(0);
    expect(INDUSTRY_OPTIONS).toContain("Fast Food");
    expect(INDUSTRY_OPTIONS).toContain("Hotel");
  });
});

describe("Shift Data Relationships", () => {
  it("all shifts have unique IDs", () => {
    const allShifts = [...sampleShifts, ...sampleMyShifts];
    const ids = allShifts.map((s) => s.id);
    const uniqueIds = new Set(ids);
    expect(ids.length).toBe(uniqueIds.size);
  });

  it("shift pay rates are within reasonable range", () => {
    const allShifts = [...sampleShifts, ...sampleMyShifts];
    for (const shift of allShifts) {
      expect(shift.payRate).toBeGreaterThanOrEqual(10);
      expect(shift.payRate).toBeLessThanOrEqual(100);
    }
  });

  it("estimatedTotal matches payRate * duration", () => {
    for (const shift of sampleShifts) {
      expect(shift.estimatedTotal).toBe(shift.payRate * shift.duration);
    }
  });
});
