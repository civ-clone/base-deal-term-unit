"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const Effect_1 = require("@civ-clone/core-rule/Effect");
const TermChoices_1 = require("@civ-clone/core-deal/Rules/TermChoices");
const TermValid_1 = require("@civ-clone/core-deal/Rules/TermValid");
const criteria_1 = require("@civ-clone/core-deal/criteria");
const UnitTerm_1 = require("./UnitTerm");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
/** A unit as a term in `game`: which a player has to give. Handing it over is the rule set’s. */
const register = (game) => {
    game.classes.register(UnitTerm_1.default);
    game.rules.register(new TermChoices_1.default('base-deal-term-unit:choices', (0, criteria_1.choosing)(UnitTerm_1.default), new Effect_1.default((from, to) => game.units
        .getByPlayer(from)
        .filter((unit) => !unit.destroyed())
        .map((unit) => new UnitTerm_1.default(from, to, unit)))), new TermValid_1.default('base-deal-term-unit:valid', (0, criteria_1.termIs)(UnitTerm_1.default), new Effect_1.default((term) => {
        const unit = term.unit();
        return unit.player() === term.from() && !unit.destroyed();
    })));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map