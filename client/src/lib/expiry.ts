// src/utils/expiry.ts
import { BaseProperty } from "@/types/BaseProperty";

/**
 * Returns true if the property expiry date is within next `days` days.
 */
export const isExpiringSoon = (property: BaseProperty, days = 7): boolean => {
  if (!property.expiryDate) return false;
  const today = new Date();
  const expiry = new Date(property.expiryDate);
  const diffDays = (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
  return diffDays <= days && diffDays >= 0;
};

/**
 * Returns true if the property is already expired.
 */
export const isExpired = (property: BaseProperty): boolean => {
  if (!property.expiryDate) return false;
  const today = new Date();
  const expiry = new Date(property.expiryDate);
  return expiry.getTime() < today.getTime();
};

/**
 * Returns a status string for the property expiry.
 */
export const getExpiryStatus = (
  property: BaseProperty
): "expired" | "expiring" | "ok" => {
  if (isExpired(property)) return "expired";
  if (isExpiringSoon(property)) return "expiring";
  return "ok";
};
