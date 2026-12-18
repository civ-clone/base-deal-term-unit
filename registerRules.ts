import Effect from '@civ-clone/core-rule/Effect';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import TermChoices from '@civ-clone/core-deal/Rules/TermChoices';
import TermValid from '@civ-clone/core-deal/Rules/TermValid';
import Unit from '@civ-clone/core-unit/Unit';
import { choosing, termIs } from '@civ-clone/core-deal/criteria';
import Game from '@civ-clone/core-game/Game';
import UnitTerm from './UnitTerm';
import { defaultGame } from '@civ-clone/core-game/defaultGame';

/** A unit as a term in `game`: which a player has to give. Handing it over is the rule set’s. */
export const register = (game: Game): void => {
  game.classes.register(UnitTerm);

  game.rules.register(
    new TermChoices(
      'base-deal-term-unit:choices',
      choosing(UnitTerm),
      new Effect((from: Player, to: Player): Term[] =>
        game.units
          .getByPlayer(from)
          .filter((unit: Unit): boolean => !unit.destroyed())
          .map((unit: Unit): Term => new UnitTerm(from, to, unit))
      )
    ),
    new TermValid(
      'base-deal-term-unit:valid',
      termIs(UnitTerm),
      new Effect((term: Term): boolean => {
        const unit = (term as UnitTerm).unit();

        return unit.player() === term.from() && !unit.destroyed();
      })
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;
