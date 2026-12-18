import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import Unit from '@civ-clone/core-unit/Unit';
/** A unit, which becomes the other player's as the deal is made. */
export declare class UnitTerm extends Term {
  private _unit;
  constructor(from: Player, to: Player, unit: Unit);
  /** A deal may have several, each a different unit. */
  isSameAs(other: Term): boolean;
  unit(): Unit;
}
export default UnitTerm;
