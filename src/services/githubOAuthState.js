const storageKey = "growtime.github.oauth";
const lifetimeMs = 10 * 60 * 1000;

/** @param {Storage} storage */
export function beginGitHubLogin(storage) {
    const state = crypto.randomUUID();
    storage.setItem(storageKey, JSON.stringify({ state, createdAt: Date.now() }));
    return state;
}

/** @param {URLSearchParams} params @param {Storage} storage */
export function consumeGitHubCallback(params, storage) {
    const stored = storage.getItem(storageKey);
    storage.removeItem(storageKey);
    const invalid = "로그인 요청을 확인할 수 없습니다. GitHub로 다시 로그인해 주세요.";
    let attempt;
    try {
        attempt = JSON.parse(stored ?? "null");
    } catch {
        throw new Error(invalid);
    }
    const state = params.get("state");
    const age = Date.now() - attempt?.createdAt;
    if (!state || state !== attempt?.state || !Number.isFinite(age) || age < 0 || age >= lifetimeMs) {
        throw new Error(invalid);
    }
    if (params.has("error")) throw new Error("GitHub 로그인이 완료되지 않았습니다. 다시 시도해 주세요.");
    const code = params.get("code");
    if (!code) throw new Error(invalid);
    return code;
}
