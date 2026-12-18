import upcomingChanges from "../data/upcoming-changes.json";
import type { Operator } from "../types/fares";

export type PendingChange = { newPrice: number };
export type PendingChanges = Record<string, PendingChange>;

/**
 * Comutator pentru scumpirile anunțate (`active` în `upcoming-changes.json`).
 *
 * Când e `false`, site-ul se comportă ca și cum n-ar exista niciun anunț:
 * alertele, toggle-urile de prețuri viitoare, mențiunile din metadata și
 * prețul „anunțat” din istoric dispar. Datele anunțurilor rămân în JSON,
 * ca să le poți reactiva cu `true` (după ce verifici data și prețurile).
 */
export const PRICE_CHANGE_ACTIVE: boolean = upcomingChanges.active;

/** Anunțurile vizibile pe site: lista goală când comutatorul e oprit. */
export const activeAnnouncements = PRICE_CHANGE_ACTIVE
  ? upcomingChanges.announcements
  : [];

export function getAnnouncement(operator: Operator) {
  return activeAnnouncements.find((item) => item.operator === operator);
}

export function getPendingChangesByOperator(operator: Operator): PendingChanges {
  return Object.fromEntries(
    (getAnnouncement(operator)?.changes ?? []).map((change) => [
      change.fareId,
      { newPrice: change.newPrice },
    ]),
  );
}

export function getPendingPrice(fareId: string): number | undefined {
  return activeAnnouncements
    .flatMap((announcement) => announcement.changes)
    .find((change) => change.fareId === fareId)?.newPrice;
}
