# Meds Marketing

Connect your agent to Frame.io, the media library and the creative-operations workspace. Read production issues, inspect scripts and performance, save requested internal records, and review script proposals.

[GitHub](https://github.com/meds-marketing/creative-strat-plugin) · [Releases and ZIP download](https://github.com/meds-marketing/creative-strat-plugin/releases/latest) · [Connection setup](https://creator.meds-marketing.com/integrations/agent-clients)

Endpoint: https://creator.meds-marketing.com/mcp

The plugin is displayed as `Meds Marketing`. Its package, MCP server and workflow skill identifiers remain `creative-strat` so existing installations and Google connections continue to work. The Meds Marketing logo is bundled as `assets/icon.png` and referenced by both listing and composer icon fields in the portable and Codex manifests.

## Organization accounts

Sign in to Meds Marketing with your existing work account. If your organization has connected Themes, use the Meds connection to browse shared projects. Editors can checkpoint approved work when the owner has enabled project mirroring. Generating media can charge the organization owner or a connected provider account.

Where workspace installation is enabled, a designated administrator can [connect a Claude workspace](https://creator.meds-marketing.com/integrations/agent-clients/organization) and assign access to approved roles. Each signed member gets a separate Meds identity on first use. Standalone [Themes organization setup](https://www.themegen.ai/onboarding/organization) is separate.

For local review uploads, install the Themes projects helper and FFmpeg. Hosted clients without local file access can browse project summaries. Keep working files on the device and share only approved deliverables.

## Verify a Codex connection

From the installed plugin directory run `node scripts/check-connection.mjs`. It starts a temporary Codex client, checks the configured Meds origin, lists tools and calls `cs_get_context`. It reports availability without printing account data. If research credentials expired, run `codex mcp login creative-strat --scopes cs:read` and retry. Refresh the chat’s tool catalog or open a new thread after reconnecting. A healthy connection can still have an older server catalog.

## ChatGPT web, desktop and mobile

Install the existing meds-marketing workflow from the BlueChew directory. It uses the existing meds-marketing cloud connection at the endpoint above. Workspace approval and each member's OAuth are separate requirements. Mobile availability and embedded UI must be checked in the actual client. This binding does not transfer Google credentials to Codex, Claude or Cursor.

## Codex

```sh
codex plugin marketplace add meds-marketing/creative-strat-plugin
codex plugin add creative-strat@creative-strat
codex mcp login creative-strat --scopes cs:read
```

The OpenAI marketplace workflow uses a ChatGPT cloud app binding. The Claude marketplace selects the generated direct-client package with its own HTTPS MCP declaration. Direct clients authenticate separately. If a connection named creative-strat already exists, reuse it and skip mcp add. Do not keep duplicate servers enabled. For a connection without the workflow package:

```sh
codex mcp add creative-strat --url https://creator.meds-marketing.com/mcp
codex mcp login creative-strat --scopes cs:read
```

## Claude Code

```sh
claude plugin marketplace add meds-marketing/creative-strat-plugin
claude plugin install creative-strat@creative-strat --scope user
claude mcp login plugin:creative-strat:creative-strat
```

Start a new session after installation. Read the creative-strat skill when working in the workspace. For a manual connection, use `claude mcp add --transport http --scope user creative-strat https://creator.meds-marketing.com/mcp`, then `claude mcp login creative-strat`.

## Cursor

Merge packaging/direct-client/cursor.mcp.json into your existing project .cursor/mcp.json or user ~/.cursor/mcp.json. Preserve other servers. Connect the server through Cursor's MCP settings using your own Google account. The ChatGPT app binding does not authenticate Cursor. Keep the canonical workflow skill available through your client's supported skill installation.

The direct-client templates also include codex.config.toml and .mcp.json for Codex and Claude. Reuse an existing connection to the canonical endpoint rather than enabling duplicate servers. The direct-client ZIP remains available from Releases.

## Monthly status (0.3.0)

Ask "What is the latest status for October?". The agent uses `cs_get_production_status` with the selected YYYY-MM month to read the real influencer Tracker. It returns full-month counts, paginated rows, source links and live retrieval times. Existing assignment tables are a separate workflow and may be empty while the Tracker contains production. Internal role is required. A dated snapshot fallback cannot verify the latest status; test tabs are excluded. Recorded approval and brief-sent fields do not prove asset delivery.

## Access and example tasks

Start with read access. Ask “What needs attention for BlueChew?”, “Show the production overview”, or “Find the script for this assignment.” For authoring, reauthorize the connection with `cs:read cs:write` through your client's supported OAuth configuration, then inspect the consent screen. Codex's explicit path is `codex mcp login creative-strat --scopes cs:read,cs:write` for a direct connection. Never assume editing was granted until the tool catalog/context confirms it. Intake metadata uses a separate `cs:intake.read` scope.

Frame.io access uses the same MCP endpoint and separate consent scopes. Request `cs:read,cs:frameio.read` for individual Frame.io reads; add `cs:frameio.comment` for requested comments or `cs:frameio.analyze` for enabled analysis. Connect your own Adobe account using the URL returned by the Frame.io connection-status tool. Availability depends on server configuration and the account's actual Frame.io permissions. Existing clients retain their existing grants until reauthorized.

Internal users can search the organization Media Index and read version-specific timeline pages using the product MCP. Optional file-linkage and report-coverage context does not establish performance for a particular delivered video revision. The individual Frame.io search uses a separate project-level permission boundary.

Connect with any Google profile explicitly linked to your Creative Strat user. Linking another sign-in does not connect its inbox. Manage clients and disconnect at https://creator.meds-marketing.com/integrations/agent-clients. Browser logout does not revoke agent grants.

Chat is complete in tools-only clients; MCP Apps rendering depends on the host. A separately consented Name Builder reservation can append a specifically approved Partnerships row. No email sending, media export, publishing or media generation is included. A package installation is not proof of an authenticated connection. Reconnect/restart a client with a stale catalog after a server or package update.

The public repository contains only the plugin, client marketplaces and setup instructions. Application/backend code and internal operational documentation are maintained separately. Local installation uses the same commands with the public repository checkout path as marketplace source. No credentials are included. The imported workflow folder binds the existing BlueChew ChatGPT app. Claude uses plugins/creative-strat-direct; additional direct MCP templates are in packaging/direct-client, outside the cloud folder. The downloadable direct-client ZIP retains its MCP declarations and omits the ChatGPT binding.

## Inline script review (0.2.0)

Ask your agent to show a script proposal. `cs_show_script_review` compares the full current and proposed documents. Read-only users can inspect it; internal write grants can save a pending document suggestion or apply a direct update. Changed scripts require a fresh rebased proposal. Unknown save responses retain their original command/key for safe checking. Chat remains complete in tools-only clients. Proposal state is temporary; keep it in chat for recovery after reconnecting.


## Update and troubleshoot

Update the marketplace in your client, then update/reinstall `creative-strat@creative-strat` and start a fresh session. Claude Code supports `claude plugin marketplace update creative-strat` followed by `claude plugin update creative-strat@creative-strat`. Codex supports `codex plugin marketplace upgrade creative-strat` followed by `codex plugin add creative-strat@creative-strat`. Review the client context before editing; updating a plugin does not grant editing access.

If you previously added the private application repository as the `creative-strat` marketplace, it can also include other plugins. Use a clean client setup or migrate those other plugin sources before replacing that shared marketplace. Existing authenticated connections need no new Google grant solely for this public packaging release.

Use the hosted connection page for workspace access questions. Open a GitHub issue for plugin setup problems with your client version and sanitized error message; omit tokens, private script bodies and creator contact details.

## App data parity (0.4.0)

Script discovery includes organization-owned standalone imports. Registered Google Docs links resolve to the saved app document; reviews and edits use its exact revision. Saved assignments and influencer briefs are separate tools from monthly Tracker production. Performance evidence includes actual date coverage. Local script saves do not export to Google Docs or send email.


### Intake and naming

With `cs:read cs:intake.read`, use `cs_list_intake`, `cs_get_intake_review`, `cs_get_intake_naming_options` and `cs_preview_intake_name` for stored intake context and a proposed Sheet row. Reserving the exact approved row additionally requires `cs:naming.write` and current internal membership. Existing grants are unchanged; request the additional scope only when this workflow is needed. Generic `cs:write` does not grant Sheets writes. `cs_reserve_intake_name` requires the candidate revision, previewed base name, specific approval and a stable command key. Check the durable candidate receipt through `cs_get_intake_review` after uncertainty. Reservation does not accept or export media or update Tracker.


The direct Claude package pins `cs:read cs:write cs:intake.read cs:naming.write` so the consent flow covers the advertised internal-authoring and intake-naming workflows. Review and approve those permissions in your own account; upgrading files does not broaden an existing grant. A read-only connection can instead pin `cs:read`. Individual Frame.io read, comment and analysis permissions remain separate and are not requested by this package.

## Consolidated media workflows, version 0.6.0

This connection includes internal organization `frameio_*` browsing, exact-name and semantic research, variants, historical launch reconciliation, CSV exports and protected original downloads. General media search remains `cs_search_media`. Individual Adobe tools remain `cs_frameio_*` and never inherit organization access. Original downloads require `cs:media.download` plus approval of exact files. Default direct-client scope requests now include that grant and `cs:frameio.read`; existing grants need reauthorization. Neither grant approves a provider comment or media analysis job.

Use one Meds connection and one AdCut connection. Remove old standalone Frame.io client entries only after the Meds catalog and reads work. The old Frame.io endpoint is retained for compatibility with other clients; it is not needed for new installations. Keep local editor connections for explicitly local work and remove obsolete proof tunnels.
