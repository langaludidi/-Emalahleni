# Vectra Assure security remediation

Readiness evidence on 6 December 2026 applies to application commit `bdc4e8ddc4986c50228edfa00d7d517b299f59bf` on draft PR #15. The application dependency finding is remediated. Managed Auth and hosted enforcement remain open. Live presentation, controlled pilot, production and real beneficiary processing remain NO-GO. [Draft PR #15](https://github.com/langaludidi/-Emalahleni/pull/15)

## Inherited Auth advisory

| Advisory | Former dependency and exposure | Supported closure |
| --- | --- | --- |
| Critical [GHSA-965c-763c-88jm / CVE-2026-114607](https://github.com/advisories/GHSA-965c-763c-88jm) | `@neondatabase/auth@0.5.0-beta` resolved `better-auth@1.6.23`. The advisory concerns a server with Magic Link, social or Generic OAuth, database-backed state and compatible verification identifiers. A vulnerable configuration can issue an impersonated session. | Upstream fixed version 1.7.7. The supported parent SDK `@neon/auth@0.8.2` now resolves `better-auth@1.7.29`. |
| High [GHSA-r4xp-prcw-77qf](https://github.com/advisories/GHSA-r4xp-prcw-77qf) | Same former affected dependency. Server exposure requires the OAuth Proxy plugin. | Upstream fixed version 1.7.7. The supported parent SDK upgrade covers this application dependency as well. |

The Worker verifies the signature with the acceptance issuer’s JWKS and enforces issuer, timing and identity claims. The frontend calls the managed Neon Auth service through the browser SDK. The browser import and Worker verifier do not establish the managed server’s deployed package version or enabled routes. The isolated branch has Magic Link disabled at inspection, but its managed server version and OAuth Proxy posture require confirmation from Neon. Keep the hosted gate open until that confirmation and verified synthetic login tests are recorded.

The parent SDK upgrade incorporated the upstream fix without a dependency override. Type checking, production static export and the existing Auth fixture flows passed. Real email verification, actual provider session issuance, expiry and revocation require hosted synthetic accounts.

## Verification

| Check | Result and environment |
| --- | --- |
| `npm ls @neon/auth better-auth --all` | Local installed tree shows `@neon/auth@0.8.2` and `better-auth@1.7.29`, including the deduplicated OAuth provider dependency. |
| `npm audit --omit=dev --json` | Exit 0. Zero runtime dependency findings on 6 December. |
| `npm audit --json` | Exit 0 on the patched lockfile, zero findings. The prior Wrangler 4.149.0 chain had three high and one moderate finding. The supported Wrangler 4.171.0 update resolves Miniflare 5.20261201.0-beta, Undici 7.30.2 and ws 8.23.1. Existing runtime packages are unchanged. The scanner package audit also returned zero findings. |
| Gitleaks 8.30.1 | No leaks in 33 candidate-range commits against local `origin/main`. Findings values were redacted. |
| `npm test` and `npm run typecheck` | Local 59 of 59 tests and type checking passed, including anonymous and expired token denial through the real local verifier. |
| Existing CI | Passed application, PostgreSQL permission/concurrency and browser checks, private scanner integration, and isolated Wrangler configuration dry-run on the validated application commit. Browser Auth and application requests used fixtures. [Application CI](https://github.com/langaludidi/-Emalahleni/actions/runs/47619278315) · [Scanner CI](https://github.com/langaludidi/-Emalahleni/actions/runs/47619282390) · [R1 dry-run](https://github.com/langaludidi/-Emalahleni/actions/runs/47619278267) |

## Residual actions

1. An authorised Neon operator must obtain the managed Auth advisory disposition, complete OTP verification with dedicated synthetic inboxes, and validate separate identities, active-role binding, session expiry and revocation. Store account handover details in the approved vault. Record only redacted results in the repository.
2. After scoped Cloudflare access restores the dedicated Worker, verify its version and three isolated rate-limit bindings. Exercise hosted anonymous and expired-token denial, unrelated-project and role-denied reads and writes, private R2 downloads, hidden storage keys, and evidence review bound to the source SHA and form version. Record request outcomes and synthetic record counts without external identifiers or tokens.
3. Apply the guarded deployment procedure only after scoped access is in place. The patched development toolchain passed the local isolated Worker dry-run, Chromium and WebKit desktop/mobile fixtures, and native scanner CI. Its hosted deployment remains unverified. No advisory severity was changed.
4. Review audit record protection after delivering download-access logging and an operator timeline. The current evidence-write and review actions emit attributed events, and the download path checks the source hash. Hosted proof of audit protection, download authorisation and redacted logs remains pending.
