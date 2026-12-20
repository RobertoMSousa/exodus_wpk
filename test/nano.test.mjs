import test from "node:test";
import assert from "node:assert/strict";
import { checkAddress } from "nanocurrency";
import { deriveNanoAddress } from "../src/lib/nano.mjs";

const GENESIS_ADDRESS = "nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3";
const ZERO_SEED = "0000000000000000000000000000000000000000000000000000000000000000";

test("deriveNanoAddress derives the account 0 address from a seed", () => {
    const address = deriveNanoAddress(ZERO_SEED);
    assert.equal(address, "nano_3i1aq1cchnmbn9x5rsbap8b15akfh7wj7pwskuzi7ahz8oq6cobd99d4r3b7");
    assert.equal(address.length, 65);
    assert.ok(checkAddress(address));
});

test("different seeds derive different addresses", () => {
    assert.notEqual(deriveNanoAddress(ZERO_SEED), deriveNanoAddress("11".repeat(32)));
});

test("checkAddress accepts nano_ and xrb_ forms and rejects a bad checksum", () => {
    assert.ok(checkAddress(GENESIS_ADDRESS));
    assert.ok(checkAddress(GENESIS_ADDRESS.replace("nano_", "xrb_")));
    assert.equal(checkAddress(GENESIS_ADDRESS.slice(0, -1) + "4"), false);
});
