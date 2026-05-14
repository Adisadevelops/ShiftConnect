import { describe, it, expect } from "vitest";

// Test seed data integrity for new screens
describe("Seed Data", () => {
  it("should export sampleShifts with required fields", async () => {
    const { sampleShifts } = await import("../lib/seed-data");
    expect(sampleShifts).toBeDefined();
    expect(Array.isArray(sampleShifts)).toBe(true);
    expect(sampleShifts.length).toBeGreaterThan(0);
    sampleShifts.forEach((shift) => {
      expect(shift.id).toBeDefined();
      expect(shift.role).toBeDefined();
      expect(shift.payRate).toBeGreaterThan(0);
      expect(shift.employerName).toBeDefined();
      expect(shift.location).toBeDefined();
    });
  });

  it("should export sampleEarnings with correct structure", async () => {
    const { sampleEarnings } = await import("../lib/seed-data");
    expect(sampleEarnings).toBeDefined();
    expect(sampleEarnings.totalShifts).toBeGreaterThan(0);
    expect(sampleEarnings.avgRating).toBeGreaterThanOrEqual(0);
    expect(sampleEarnings.avgRating).toBeLessThanOrEqual(5);
    expect(typeof sampleEarnings.today).toBe("number");
    expect(typeof sampleEarnings.thisWeek).toBe("number");
    expect(typeof sampleEarnings.thisMonth).toBe("number");
    expect(typeof sampleEarnings.pending).toBe("number");
  });

  it("should export sampleConversations with required fields", async () => {
    const { sampleConversations } = await import("../lib/seed-data");
    expect(sampleConversations).toBeDefined();
    expect(Array.isArray(sampleConversations)).toBe(true);
    sampleConversations.forEach((conv) => {
      expect(conv.id).toBeDefined();
      expect(conv.participantName).toBeDefined();
      expect(conv.lastMessage).toBeDefined();
      expect(conv.lastMessageTime).toBeDefined();
    });
  });

  it("should export sampleNotifications with required fields", async () => {
    const { sampleNotifications } = await import("../lib/seed-data");
    expect(sampleNotifications).toBeDefined();
    expect(Array.isArray(sampleNotifications)).toBe(true);
    sampleNotifications.forEach((notif) => {
      expect(notif.id).toBeDefined();
      expect(notif.title).toBeDefined();
      expect(notif.body).toBeDefined();
      expect(notif.type).toBeDefined();
      expect(typeof notif.read).toBe("boolean");
    });
  });

  it("should export SKILL_OPTIONS as array of objects with id and name", async () => {
    const { SKILL_OPTIONS } = await import("../lib/seed-data");
    expect(SKILL_OPTIONS).toBeDefined();
    expect(Array.isArray(SKILL_OPTIONS)).toBe(true);
    expect(SKILL_OPTIONS.length).toBeGreaterThan(5);
    SKILL_OPTIONS.forEach((skill) => {
      expect(skill.id).toBeDefined();
      expect(skill.name).toBeDefined();
      expect(skill.category).toBeDefined();
    });
  });

  it("should export INDUSTRY_OPTIONS as string array", async () => {
    const { INDUSTRY_OPTIONS } = await import("../lib/seed-data");
    expect(INDUSTRY_OPTIONS).toBeDefined();
    expect(Array.isArray(INDUSTRY_OPTIONS)).toBe(true);
    expect(INDUSTRY_OPTIONS.length).toBeGreaterThan(3);
    INDUSTRY_OPTIONS.forEach((ind) => {
      expect(typeof ind).toBe("string");
    });
  });
});

// Test shift data model
describe("Shift Data Model", () => {
  it("should have valid distance values", async () => {
    const { sampleShifts } = await import("../lib/seed-data");
    sampleShifts.forEach((shift) => {
      if (shift.distance !== undefined) {
        expect(shift.distance).toBeGreaterThanOrEqual(0);
      }
    });
  });

  it("should have valid worker fill counts", async () => {
    const { sampleShifts } = await import("../lib/seed-data");
    sampleShifts.forEach((shift) => {
      expect(shift.workersNeeded).toBeGreaterThan(0);
      expect(shift.workersFilled).toBeGreaterThanOrEqual(0);
      expect(shift.workersFilled).toBeLessThanOrEqual(shift.workersNeeded);
    });
  });

  it("should have valid estimated totals", async () => {
    const { sampleShifts } = await import("../lib/seed-data");
    sampleShifts.forEach((shift) => {
      expect(shift.estimatedTotal).toBeGreaterThan(0);
    });
  });
});

// Test earnings data model
describe("Earnings Data Model", () => {
  it("should have valid percentage values", async () => {
    const { sampleEarnings } = await import("../lib/seed-data");
    expect(sampleEarnings.onTimePercent).toBeGreaterThanOrEqual(0);
    expect(sampleEarnings.onTimePercent).toBeLessThanOrEqual(100);
    expect(sampleEarnings.repeatHirePercent).toBeGreaterThanOrEqual(0);
    expect(sampleEarnings.repeatHirePercent).toBeLessThanOrEqual(100);
  });

  it("should have non-negative earnings values", async () => {
    const { sampleEarnings } = await import("../lib/seed-data");
    expect(sampleEarnings.today).toBeGreaterThanOrEqual(0);
    expect(sampleEarnings.thisWeek).toBeGreaterThanOrEqual(0);
    expect(sampleEarnings.thisMonth).toBeGreaterThanOrEqual(0);
    expect(sampleEarnings.pending).toBeGreaterThanOrEqual(0);
  });
});

// Test route file existence
describe("Route Files", () => {
  it("should have all new screen files", async () => {
    const fs = await import("fs");
    const path = await import("path");
    const appDir = path.join(process.cwd(), "app");
    
    const requiredScreens = [
      "earnings.tsx",
      "ratings.tsx",
      "applicant-review.tsx",
      "shift-monitor.tsx",
      "worker-view.tsx",
      "employer-billing.tsx",
      "favorites.tsx",
      "signup-worker.tsx",
      "signup-employer.tsx",
      "forgot-password.tsx",
      "auth.tsx",
      "onboarding.tsx",
      "shift-detail.tsx",
      "apply.tsx",
      "clock-in.tsx",
      "active-shift.tsx",
      "clock-out.tsx",
      "chat.tsx",
      "notifications.tsx",
      "edit-profile.tsx",
      "settings.tsx",
    ];

    requiredScreens.forEach((screen) => {
      const filePath = path.join(appDir, screen);
      expect(fs.existsSync(filePath)).toBe(true);
    });
  });

  it("should have all tab layout files", async () => {
    const fs = await import("fs");
    const path = await import("path");
    const appDir = path.join(process.cwd(), "app");

    const requiredLayouts = [
      "(tabs)/_layout.tsx",
      "(tabs)/index.tsx",
      "(tabs)/browse.tsx",
      "(tabs)/my-shifts.tsx",
      "(tabs)/messages.tsx",
      "(tabs)/profile.tsx",
      "(employer-tabs)/_layout.tsx",
      "(employer-tabs)/index.tsx",
      "(employer-tabs)/post-shift.tsx",
      "(employer-tabs)/manage.tsx",
      "(employer-tabs)/employer-messages.tsx",
      "(employer-tabs)/account.tsx",
    ];

    requiredLayouts.forEach((layout) => {
      const filePath = path.join(appDir, layout);
      expect(fs.existsSync(filePath)).toBe(true);
    });
  });
});
