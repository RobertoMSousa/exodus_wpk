import { deriveAddress, derivePublicKey, deriveSecretKey } from "nanocurrency";

/**
 * Derive the Nano (XNO) account 0 address from a 32-byte seed in hex.
 * Nano keys are Ed25519 with BLAKE2b-512, so this uses the nanocurrency toolkit.
 *
 * @param {string} seedHex - 64 hex characters (32 bytes)
 * @returns {string} address in the form nano_<60 chars>
 */
export function deriveNanoAddress(seedHex) {
    const secretKey = deriveSecretKey(seedHex, 0);
    const publicKey = derivePublicKey(secretKey);
    return deriveAddress(publicKey, { useNanoPrefix: true });
}
