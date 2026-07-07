import type { Fighter } from "@/components/pixel/fighters";

export type DuelStatus = "select" | "fighting" | "won" | "lost";

/** One of the three moves a combatant can take on their turn. */
export type DuelAction = "strike" | "guard" | "focus";

export type DuelSide = "player" | "enemy";

/** How a resolved action turned out — the UI keys its animation off `kind`. */
export type DuelHitKind = "hit" | "crit" | "guard" | "focus" | "miss";

export type Combatant = {
  fighter: Fighter;
  hp: number;
  maxHp: number;
  /** 0..MAX_CHARGE — spent to power up strikes; built by `focus`. */
  charge: number;
  /** True for the turn immediately after this side guarded. */
  guarding: boolean;
};

/** A single resolved action, appended to the duel log for animation + replay. */
export type DuelEvent = {
  id: number;
  side: DuelSide;
  action: DuelAction;
  kind: DuelHitKind;
  /** Damage dealt to the *other* side (0 for guard/focus/miss). */
  damage: number;
  /** The jutsu name called out on a strike, if any. */
  jutsu?: string;
  /** Human-readable line for a battle log ("Naruto lands Rasengan!"). */
  text: string;
};

/** Everything the UI needs to render the duel. Returned by `useDuel`. */
export type DuelState = {
  status: DuelStatus;
  /** All curated shinobi to pick from on the select screen. */
  roster: Fighter[];
  player: Combatant | null;
  enemy: Combatant | null;
  /** Full chronological event log. */
  log: DuelEvent[];
  /** The most recent event (convenience for one-shot animations). */
  lastEvent: DuelEvent | null;
  /** 1-based turn counter. */
  turn: number;
  /** True while an action is resolving — the UI should disable move buttons. */
  busy: boolean;
  maxCharge: number;

  // ---- actions ----
  /** Pick your fighter (enemy is chosen automatically) and begin. */
  choose: (fighterId: string) => void;
  /**
   * Take your turn; the enemy responds automatically after a beat.
   * A strike may name the jutsu to throw (from the fighter's jutsuList);
   * omitted, one is picked at random.
   */
  act: (action: DuelAction, jutsu?: string) => void;
  /** Back to the fighter-select screen. */
  restart: () => void;
};

export const DUEL_ACTIONS: { id: DuelAction; label: string; kanji: string; hint: string }[] = [
  { id: "strike", label: "Strike", kanji: "撃", hint: "Attack — stronger with charge" },
  { id: "guard", label: "Guard", kanji: "守", hint: "Halve the next hit you take" },
  { id: "focus", label: "Focus", kanji: "集", hint: "Build chakra for a bigger strike" },
];
