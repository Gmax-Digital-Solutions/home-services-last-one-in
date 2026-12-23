"use client";

import { useSyncExternalStore } from "react";
import { POOL_KEY } from "@/config/trial";
import { week, type Weekday } from "@/content/crew";
import { looks, type Look } from "@/content/looks";
import { sizes, trees } from "@/content/prices";
import type { PoolShape } from "@/lib/price";

/**
 * What somebody has told us about their pool. It follows them from page to page, stays in
 * their browser, and is sent only if they book.
 */
export type Pool = { look: Look | ""; usual: Weekday | ""; shape: PoolShape | null };

const empty: Pool = { look: "", usual: "", shape: null };
let current = empty;
let loaded = false;
const listeners = new Set<() => void>();

/** Anything in storage may be old or edited, so only what still makes sense is kept. */
export function readPool(raw: Record<string, unknown>): Pool {
  const shape = (raw.shape ?? {}) as Record<string, unknown>;
  const size = sizes.find((s) => s.slug === shape.size)?.slug;
  const shade = trees.find((t) => t.slug === shape.trees)?.slug;
  return {
    look: looks.find((l) => l.slug === raw.look)?.slug ?? "",
    usual: week.find((w) => w.day === raw.usual)?.day ?? "",
    shape: size && shade ? { size, trees: shade, screen: shape.screen === true } : null,
  };
}

function load() {
  if (loaded) return;
  loaded = true;
  try {
    current = readPool(JSON.parse(localStorage.getItem(POOL_KEY) ?? "{}") ?? {});
  } catch {
    // Storage can be blocked, for example inside a frame. Everything still works until a reload.
  }
}

export function setPool(change: Partial<Pool>) {
  load();
  current = { ...current, ...change };
  try {
    localStorage.setItem(POOL_KEY, JSON.stringify(current));
  } catch {}
  listeners.forEach((tell) => tell());
}

const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => listeners.delete(tell);
};

export const usePool = () =>
  useSyncExternalStore(
    subscribe,
    () => {
      load();
      return current;
    },
    () => empty,
  );
