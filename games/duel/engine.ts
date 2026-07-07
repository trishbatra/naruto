import type { Combatant, DuelAction, DuelEvent, DuelHitKind, DuelSide } from "./types";

export const MAX_HP = 100;
export const MAX_CHARGE = 3;

const BASE_STRIKE = 14;
const STRIKE_VARIANCE = 6; // ±
const CHARGE_BONUS = 9; // per charge point spent
const CRIT_CHANCE = 0.18;
const CRIT_MULT = 1.8;
const MISS_CHANCE = 0.06;
const GUARD_REDUCTION = 0.5;

export function makeCombatant(fighter: Combatant["fighter"]): Combatant {
  return { fighter, hp: MAX_HP, maxHp: MAX_HP, charge: 0, guarding: false };
}

function randBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

let eventSeq = 0;
export function nextEventId(): number {
  return ++eventSeq;
}

/**
 * Resolve one action by `side` against the two combatants. Mutates neither
 * argument — returns fresh `attacker`/`defender` states plus the event to log.
 * The caller decides how the returned states map back onto player/enemy.
 */
export function resolveAction(
  side: DuelSide,
  action: DuelAction,
  attacker: Combatant,
  defender: Combatant,
  chosenJutsu?: string
): { attacker: Combatant; defender: Combatant; event: DuelEvent } {
  const atk: Combatant = { ...attacker, guarding: false };
  const def: Combatant = { ...defender };
  const name = atk.fighter.short || atk.fighter.name;

  if (action === "focus") {
    atk.charge = Math.min(MAX_CHARGE, atk.charge + 1);
    return {
      attacker: atk,
      defender: def,
      event: event(side, action, "focus", 0, `${name} gathers chakra.`),
    };
  }

  if (action === "guard") {
    atk.guarding = true;
    return {
      attacker: atk,
      defender: def,
      event: event(side, action, "guard", 0, `${name} braces for the next blow.`),
    };
  }

  // ---- strike ----
  const jutsu = chosenJutsu ?? pickJutsu(atk);
  if (Math.random() < MISS_CHANCE) {
    atk.charge = 0;
    return {
      attacker: atk,
      defender: def,
      event: event(side, action, "miss", 0, `${name}'s ${jutsu} misses!`, jutsu),
    };
  }

  const isCrit = Math.random() < CRIT_CHANCE;
  let dmg = randBetween(BASE_STRIKE - STRIKE_VARIANCE, BASE_STRIKE + STRIKE_VARIANCE);
  dmg += atk.charge * CHARGE_BONUS;
  if (isCrit) dmg *= CRIT_MULT;
  if (def.guarding) dmg *= GUARD_REDUCTION;
  dmg = Math.max(1, Math.round(dmg));

  atk.charge = 0; // striking spends all built charge
  def.hp = Math.max(0, def.hp - dmg);

  const kind: DuelHitKind = isCrit ? "crit" : "hit";
  const text = isCrit
    ? `${name} lands a CRITICAL ${jutsu} for ${dmg}!`
    : `${name} hits with ${jutsu} for ${dmg}.`;
  return { attacker: atk, defender: def, event: event(side, action, kind, dmg, text, jutsu) };
}

/** Simple enemy AI: focus early, guard when hurt, otherwise strike. */
export function pickEnemyAction(enemy: Combatant, player: Combatant): DuelAction {
  const lowHp = enemy.hp / enemy.maxHp < 0.35;
  // If badly hurt and the player has charge stored, brace for the big hit.
  if (lowHp && player.charge >= 2 && Math.random() < 0.6) return "guard";
  // Occasionally build charge for a heavier strike, but not if fully charged.
  if (enemy.charge < MAX_CHARGE && Math.random() < 0.3) return "focus";
  return "strike";
}

function pickJutsu(c: Combatant): string {
  const list = c.fighter.jutsuList;
  if (!list || list.length === 0) return "Taijutsu";
  return list[Math.floor(Math.random() * list.length)];
}

function event(
  side: DuelSide,
  action: DuelAction,
  kind: DuelHitKind,
  damage: number,
  text: string,
  jutsu?: string
): DuelEvent {
  return { id: nextEventId(), side, action, kind, damage, text, jutsu };
}

export const DUEL_HS_KEY = "duel";
