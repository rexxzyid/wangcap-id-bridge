import { describe, expect, test } from "bun:test";
import * as bridge from "../dist/index.js";

describe("wangcap-id-bridge dist", () => {
  test("exports core functions", () => {
    expect(typeof bridge.generateKeyPair).toBe("function");
    expect(typeof bridge.encodeNode).toBe("function");
    expect(typeof bridge.decodeNode).toBe("function");
    expect(Object.keys(bridge).length).toBeGreaterThan(30);
  });

  test("generateKeyPair returns key material", () => {
    const pair = bridge.generateKeyPair();
    expect(pair.pubKey.length).toBeGreaterThanOrEqual(32);
    expect(pair.privKey.length).toBe(32);
  });
});
