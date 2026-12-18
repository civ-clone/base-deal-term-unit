import Deal from '@civ-clone/core-deal/Deal';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import TermCarriedOut from '@civ-clone/core-deal/Rules/TermCarriedOut';
import TermInRules from '@civ-clone/core-deal/Rules/TermInRules';
import Unit from '@civ-clone/core-unit/Unit';
import UnitTerm from '../UnitTerm';
import { checkDeal } from '@civ-clone/core-deal/settle';
import { choicesOf } from '@civ-clone/core-deal/terms';
import { expect } from 'chai';
import register from '../registerRules';

const setUp = () => {
  const game = new Game(),
    [a, b] = [new Player(game.rules), new Player(game.rules)],
    // A unit needs a whole world to be made in: all that is asked of it here is whose it is and whether it stands.
    unit = (player: Player, destroyed: boolean = false): Unit =>
      Object.assign(Object.create(Unit.prototype), {
        destroyed: () => destroyed,
        player: () => player,
      }),
    reason = (...units: Unit[]) =>
      checkDeal(
        new Deal(a, b, ...units.map((one) => new UnitTerm(a, b, one))),
        game.rules
      )?.reason;

  register(game);
  game.rules.register(
    new TermInRules(new Effect((): boolean => true)),
    new TermCarriedOut('test:hand-over', new Effect((): void => {}))
  );

  return { a, b, game, reason, unit };
};

describe('UnitTerm', (): void => {
  it('is one of its giver’s units, still standing', (): void => {
    const { a, b, reason, unit } = setUp();

    expect(reason(unit(a))).undefined;
    expect(reason(unit(b))).equal('invalid');
    expect(reason(unit(a, true))).equal('invalid');
  });

  it('may be on a deal several times, each a different unit', (): void => {
    const { a, reason, unit } = setUp(),
      one = unit(a);

    expect(reason(one, unit(a))).undefined;
    expect(reason(one, one)).equal('repeated');
  });

  it('offers every unit its giver has', (): void => {
    const { a, b, game, unit } = setUp(),
      [mine, lost, theirs] = [unit(a), unit(a, true), unit(b)];

    game.units.register(mine, lost, theirs);

    expect(
      choicesOf(a, b, UnitTerm, game.rules).map((term) =>
        (term as UnitTerm).unit()
      )
    ).eql([mine]);
  });

  it('can’t be given in a game with no rule for handing one over', (): void => {
    const { a, game, reason, unit } = setUp();

    game.rules.unregister(game.rules.getById('test:hand-over')!);

    expect(reason(unit(a))).equal('invalid');
  });

  it('is known to a saved game', (): void => {
    expect(setUp().game.classes.get('UnitTerm')).equal(UnitTerm);
  });
});
