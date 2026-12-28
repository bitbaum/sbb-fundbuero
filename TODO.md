# TODO — SBB Fundbüro

Split by what the item actually blocks. A thing is a **launch blocker** only if
shipping without it would mislead a user or lose their data — not because it
would be nice.

Verified against the tree on 2026-09-18. Anything not written down here is not
tracked; there is no second list.

---

## Launch blockers

Nothing here is optional before this is described to anyone as working.

- [x] ~~**The found half of a lost-and-found does not exist.**~~ Done:
      `POST /api/found-items` writes them, matching runs on both sides, and the
      seed creates one. Verified end to end against a live database.
- [ ] **No claim flow.** Anyone who sees a found item can claim it. Needs the
      challenge-based resolution described in `AGENTS.md`, and found-item
      details private by default until then.
- [ ] **Staff authentication is a single shared token, not accounts.**
      `lib/server/auth.ts` closed the open door — every staff route now checks
      a server-side secret and FAILS CLOSED when none is configured — but there
      is still no per-person identity, so `claim_resolutions.resolver_name` is
      whatever the actor typed. Real accounts are the remaining work.
- [ ] **Photo upload is declared but impossible.** `images` validates as
      `Joi.array().items(Joi.string().uri())` — URLs the client must already
      host. There is no upload route, no storage, no presign, nothing.
- [x] ~~**The UI cannot report that the backend is down.**~~ Gone with the
      rebuild (#63): `useApiWithFallback` and `lib/mock-data.ts` no longer
      exist. A failed report shows its error, an unreachable one is queued and
      the passenger is told so, and the staff board marks the connection down.
- [x] ~~**No migrations.**~~ Done: Drizzle migrations in `db/migrations`,
      applied by `pnpm run db:setup` along with `db/rls.sql`. The container's
      init hook is no longer used — it runs once on an empty volume and never
      again, which is a bootstrap rather than a migration system.
- [x] ~~**Retention is not enforced anywhere.**~~ Done: `delete_after` on every
      table holding personal data, and `pnpm run db:purge` reads it. Proved
      against a real database — a report past its deadline is deleted by name,
      its identifiers cascade, and nothing not yet due is touched. The box's
      timer reaches it through `POST /api/cron/purge`; see "Keeping the live
      deployment fed".
- [x] ~~**One language.**~~ Done: `lib/i18n/messages.ts` carries de, fr, it
      and en, typed `Record<Locale, Record<MessageKey, string>>`, so a key
      missing from any locale fails `tsc`.
- [x] ~~**No `LICENSE` file.**~~ Done: MIT, added in #82.

---

## Security

- [x] ~~**Hardcoded JWT fallback secret.**~~ Gone: `services/` was deleted in
      the rebuild (#63), and nothing in the app reads `JWT_SECRET`. Staff
      routes fail closed on `STAFF_ACCESS_TOKEN` instead (`lib/server/auth.ts`).
- [x] ~~**No row-level security.**~~ Done in `db/rls.sql`, and proved against a
      real Postgres rather than asserted. Note the deviation from the brief:
      `anon` and `authenticated` are Supabase roles and this runs on plain
      Postgres with no PostgREST, so creating them would have proved nothing.
      The intent is implemented instead — `REVOKE ALL` from `PUBLIC`, ENABLE
      plus FORCE RLS on all 14 tables, an app role that owns nothing, and
      grants enumerated per table.
- [ ] **No server-side authorisation on mutations.** Every mutation must check
      the actor server-side, not rely on the client not offering the button.
- [ ] **Found-item detail exposure.** Once found items exist, their details must
      not be readable without a resolved claim. A public listing naming a
      recovered phone is a shopping list for opportunists.
- [ ] **Audit log is write-only in practice.** `audit_log` is defined; nothing
      reads it and little writes to it. Claim resolutions in particular must be
      logged with a named resolver.

---

## Regulatory

- [x] ~~**Retention deadlines as a column, with a scheduled purge.**~~ Written
      and tested (`scripts/purge-expired.ts`). The orphan clause carries an
      hour's grace because a contact row is inserted moments before its report,
      outside a transaction — without it a purge landing in that gap would
      delete a contact whose report was about to reference it.
- [ ] **VPB Art. 77 (SR 745.11)** governs found property in public transport,
      not the ZGB's general five-year rule: the operator counts as finder but
      may claim no finder's reward (Abs. 2), must notify a known loser and store
      the item appropriately (Abs. 3), and may auction after **three months** —
      **one month** if the item is worth ≤ CHF 50 (Abs. 4). Any retention period
      the product implements has to be consistent with this.
- [ ] **revDSG / nLPD.** A loss report is personal data, often with contact
      details and sometimes a photo of someone's possessions. Needs a lawful
      basis, a stated purpose, a retention period, and deletion on request.
- [ ] **WCAG 2.2 AA, tested rather than assumed.** Swiss public transport is
      covered by the BehiG (Behindertengleichstellungsgesetz, SR 151.3);
      accessibility is not a nice-to-have here.
- [ ] **Trademark.** The `sbb` tenant uses a third-party mark and is a pitch
      artefact. `isConcept: true` must keep emitting the "unabhängiges Konzept"
      notice and `noindex`. Revisit before any tenant with `isConcept: true` is
      served on a public URL.
      **2026-12-28: it is.** The public deployment runs with
      `NEXT_PUBLIC_TENANT=sbb`, against the rule in `lib/tenant.ts`. Until the
      owner decides (unset the variable on the box, or keep the livery), every
      page carries the notice above its header, the title says "Konzept, kein
      Dienst", and the notice links the operator's real lost-property service.

---

## Keeping the live deployment fed

- [ ] **The timetable import needs a nightly cron.** Journeys are imported per
      OPERATING DATE, so the station suggestions go empty once the imported
      days run out. The box holds two operating days (2026-09-11 and
      2026-09-12) for ten stations, loaded by hand, and **that date has
      passed**: on 2026-09-18 the live `/api/trips/suggest` for Bern returned
      journeys at 2026-09-12T06:00Z and `usable: false` with no suggestions
      at 2026-09-18T06:00Z. The flow still works, because it falls back to
      asking for the train, but the step that is the product's point shows
      nothing. Needs a human refill on the box until the cron exists.
- [x] ~~**Prove the purge timer fires.**~~ Done 2026-09-11. The purge is
      `lib/server/purge.ts`, reached by `POST /api/cron/purge` with
      `Authorization: Bearer $CRON_SECRET` — the fleet's `appcron-<app>-<job>`
      mechanism: a systemd timer on the box calling the route on localhost,
      Telegram alert on failure (loki #616, 03:30 UTC daily). Fired
      once by hand after the deploy of `5ad6b87`:
      `appcron-sbb-fundbuero-purge.service` → `Result=success`, `HTTP 200`,
      and the app logged `0 reports, 0 found items, 0 contacts` — nothing was
      due, which is the correct answer for a database with no reports. From
      outside, the route answers 401 without the secret and 405 to GET. Check
      any day with `journalctl -u appcron-sbb-fundbuero-purge -n 3`.

## Needs one free registration

- [ ] **Register for an opentransportdata.swiss API key.** Free and
      self-service at https://api-manager.opentransportdata.swiss/ — create an
      Application and subscribe to the Formation Service. Then
      `OPENTRANSPORTDATA_API_KEY=… pnpm run formations:harvest`, on a daily
      cron.

      This is the only item here with a deadline that does not wait: the
      formation API answers for today..today+3 and there is no archive, so
      every day without it is a day whose coach data cannot be reconstructed
      later from any source. The harvester is written and refuses to run
      without the key.

## Later

Real work, but nothing here misleads anyone in the meantime.

- [ ] Regional operator fragmentation (VBZ, ZVV, PostAuto, SZU, VZO each run
      their own lost-property process). A passenger who loses something on a
      tram has to work out which operator to contact. This is the largest
      unaddressed gap in the Swiss picture, and it is out of scope until the
      single-operator case works end to end.
- [ ] Push notifications rather than an open socket.
- [ ] Offline queue for reports composed without signal.
- [ ] Instrument time-to-report as a product metric, so the assumption the
      product rests on becomes measurable rather than asserted.

---

## Answered questions

Kept because the reasoning is worth more than the conclusion.

- **Rewards for returned items — no.** Not on incentive-design grounds first,
  but legal ones: VPB Art. 77 Abs. 2 bars a transport operator from claiming a
  finder's reward. The behavioural evidence points the same way — Frey &
  Oberholzer-Gee (1997), run on a real Swiss cantonal referendum, found offering
  compensation *halved* acceptance of a nuclear-waste repository (50.8% → 24.6%),
  and raising the amount did not help.
- **Kubernetes — no.** One host behind Caddy. The manifests are deleted.
- **Microservices — no.** Four services, two of them stubs, is a distributed
  system for a product with no users.
