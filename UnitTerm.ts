import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import Unit from '@civ-clone/core-unit/Unit';

/** A unit, which becomes the other player's as the deal is made. */
export class UnitTerm extends Term {
  private _unit: Unit;

  constructor(from: Player, to: Player, unit: Unit) {
    super(from, to);

    this._unit = unit;

    this.addKey('unit');
  }

  /** A deal may have several, each a different unit. */
  isSameAs(other: Term): boolean {
    return other instanceof UnitTerm && other.unit() === this._unit;
  }

  unit(): Unit {
    return this._unit;
  }
}

export default UnitTerm;
