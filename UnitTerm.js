"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitTerm = void 0;
const Term_1 = require("@civ-clone/core-deal/Term");
/** A unit, which becomes the other player's as the deal is made. */
class UnitTerm extends Term_1.default {
    constructor(from, to, unit) {
        super(from, to);
        this._unit = unit;
        this.addKey('unit');
    }
    /** A deal may have several, each a different unit. */
    isSameAs(other) {
        return other instanceof UnitTerm && other.unit() === this._unit;
    }
    unit() {
        return this._unit;
    }
}
exports.UnitTerm = UnitTerm;
exports.default = UnitTerm;
//# sourceMappingURL=UnitTerm.js.map