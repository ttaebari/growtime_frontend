import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { beginGitHubLogin, consumeGitHubCallback } from "../src/services/githubOAuthState.js";

let storage;
beforeEach(() => {
    const values = new Map();
    storage = {
        getItem: (key) => values.get(key) ?? null,
        setItem: (key, value) => values.set(key, value),
        removeItem: (key) => values.delete(key),
    };
});

test("only the latest login in this tab can exchange its code, once", () => {
    const first = beginGitHubLogin(storage);
    const state = beginGitHubLogin(storage);
    assert.notEqual(state, first);
    const params = new URLSearchParams({ state, code: "example" });
    assert.equal(consumeGitHubCallback(params, storage), "example");
    assert.throws(() => consumeGitHubCallback(params, storage));
});

test("missing state, mismatch and cancellation stop the exchange", () => {
    for (const input of [{ code: "example" }, { state: "different", code: "example" }, { error: "access_denied" }, {}]) {
        const state = beginGitHubLogin(storage);
        const params = new URLSearchParams("code" in input ? input : { state, ...input });
        assert.throws(() => consumeGitHubCallback(params, storage));
        assert.throws(() => consumeGitHubCallback(new URLSearchParams({ state, code: "example" }), storage));
    }
});

test("a login expires after ten minutes", (t) => {
    const start = Date.now();
    const now = t.mock.method(Date, "now", () => start);
    const state = beginGitHubLogin(storage);
    now.mock.mockImplementation(() => start + 600_000);
    assert.throws(() => consumeGitHubCallback(new URLSearchParams({ state, code: "example" }), storage));
});
