---
title: "Workflows"
description: "Added by the Workflows plugin: what starts them, their steps and how each run went."
sidebar_position: 46
---

Added by the Workflows plugin: what starts them, their steps and how each run went.

## `GET /workflows`

Every workflow. From the Workflows plugin (404 while it isn’t installed).

- **Needs:** A key with `workflows:read`, or a person whose role allows `workflows.use`.
- **Answers:** 200 with a list of [Workflow](/docs/developers/rest/shapes#workflow).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `status` | `draft`, `active`, `paused`, `archived` |  | Only these. Archived ones come only when asked for. |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `updated_since` | time |  | Only records changed at or after this time, ISO 8601 with a time zone (2026-12-10T09:00:00Z), for incremental sync: note the time before the first page, read every page, and pass that time next run. Deleted records aren’t listed here: `/deleted` lists them. |

```http
GET /api/v1/workflows
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "name": "Close early",
      "about": "Asks first, then tells the next shift.",
      "status": "draft",
      "starts": "hand",
      "steps": 2,
      "version": null,
      "changed": true,
      "paused_why": "",
      "acts_as": null,
      "next_at": null,
      "created_at": "2026-12-10T17:00:00.000Z",
      "updated_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `GET /workflows/{id}`

One workflow, with its draft. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:read`, or a person whose role allows `workflows.use`.
- **Answers:** 200 with [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

```http
GET /api/v1/workflows/1
```

200 OK

```json
{
  "id": 1,
  "name": "Close early",
  "about": "Asks first, then tells the next shift.",
  "status": "active",
  "starts": "hand",
  "steps": 2,
  "version": 1,
  "changed": false,
  "paused_why": "",
  "acts_as": 1,
  "next_at": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "rev": 0,
  "tell": "both",
  "draft": {
    "trigger": { "kind": "hand", "set": { "who": "staff" } },
    "steps": [
      {
        "id": "s1",
        "kind": "ask",
        "set": { "who": "admins", "title": "Close early today?", "n": "2", "unit": "hours" },
        "arms": [
          {
            "key": "yes",
            "steps": [
              {
                "id": "s2",
                "kind": "op:addShiftNote",
                "set": { "text": "We close early today, says {{s1.by}}." }
              }
            ]
          },
          { "key": "no", "steps": [] },
          { "key": "late", "steps": [] }
        ]
      }
    ],
    "next": 3
  },
  "published": {
    "trigger": { "kind": "hand", "set": { "who": "staff" } },
    "steps": [
      {
        "id": "s1",
        "kind": "ask",
        "set": { "who": "admins", "title": "Close early today?", "n": "2", "unit": "hours" },
        "arms": [
          {
            "key": "yes",
            "steps": [
              {
                "id": "s2",
                "kind": "op:addShiftNote",
                "set": { "text": "We close early today, says {{s1.by}}." }
              }
            ]
          },
          { "key": "no", "steps": [] },
          { "key": "late", "steps": [] }
        ]
      }
    ],
    "next": 3
  },
  "not_ready": []
}
```

## `POST /workflows`

Make a workflow. A draft: it does nothing until a person publishes it. Empty, from a ready-made one, or as you send it. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:write`, or a person whose role allows `workflows.use`.
- **Answers:** 201 with [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewWorkflow`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 100 characters. |
| `about` | text |  | What it is for. At most 500 characters. |
| `template` | text |  | The `id` of a ready-made one to begin with. |
| `draft` | object |  | Or the whole drawing. A template’s place is taken by it. |
| `draft.trigger` | object |  |  |
| `draft.steps` | list of object |  |  |
| `draft.next` | whole number |  | The number the next new step gets. |

```http
POST /api/v1/workflows
{
  "name": "Close early",
  "about": "Asks first, then tells the next shift.",
  "draft": {
    "trigger": { "kind": "hand", "set": { "who": "staff" } },
    "steps": [
      {
        "id": "s1",
        "kind": "ask",
        "set": { "who": "admins", "title": "Close early today?", "n": "2", "unit": "hours" },
        "arms": [
          {
            "key": "yes",
            "steps": [
              {
                "id": "s2",
                "kind": "op:addShiftNote",
                "set": { "text": "We close early today, says {{s1.by}}." }
              }
            ]
          },
          { "key": "no", "steps": [] },
          { "key": "late", "steps": [] }
        ]
      }
    ]
  }
}
```

201 Created, with the [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole) as it is now, like [`GET /workflows/{id}`](#get-workflowsid).

## `PATCH /workflows/{id}`

Change a workflow’s draft, name or purpose. What runs is the published version, and it stays as it is. A changed draft can be undone on its page. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:write`, or a person whose role allows `workflows.use`.
- **Answers:** 200 with [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

The body (`WorkflowChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 100 characters. |
| `about` | text |  | At most 500 characters. |
| `tell` | `both`, `bell`, `email`, `none` |  | Who hears when it fails: a notice, an email, both or neither. |
| `draft` | object |  | `trigger`: its `kind`, its boxes in `set`, and `only` for “Only when”. `steps`: each with an `id` like s1, its `kind`, its boxes in `set`, and `arms` (each a `key`, a `label`, `when` and its own `steps`) when it branches. A value goes into a box as {{trigger.id}} or {{s1.name}}. |
| `draft.trigger` | object |  |  |
| `draft.steps` | list of object |  |  |
| `draft.next` | whole number |  | The number the next new step gets. |
| `rev` | whole number |  | The `rev` you changed. Needed with `draft`. |

```http
PATCH /api/v1/workflows/1
{ "tell": "both" }
```

200 OK, with the [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole) as it is now, like [`GET /workflows/{id}`](#get-workflowsid).

## `POST /workflows/{id}/publish`

Publish a draft and turn it on. For a person signed in from an app: the workflow acts as them from now on. A key is nobody, so it is refused. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:manage`, or a person whose role allows `workflows.admin`.
- **Answers:** 200 with [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

The body (`WorkflowNote`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `rev` | whole number | yes | The `rev` of the draft that was looked at. When somebody changed it since, it is refused. |
| `note` | text |  | What changed in this version. At most 300 characters. |

**Refused, because a workflow acts as whoever publishes it**

```http
POST /api/v1/workflows/1/publish
{ "rev": 0 }
```

409 Conflict

```json
{
  "error": {
    "code": "refused",
    "message": "Only a person can publish a workflow, since it acts as them. Do it signed in from an app, or on the page."
  }
}
```

```http
POST /api/v1/workflows/1/publish
{ "rev": 0, "note": "First version" }
```

200 OK, with the [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole) as it is now, like [`GET /workflows/{id}`](#get-workflowsid).

## `POST /workflows/{id}/pause`

Turn a workflow off. Nothing starts, and a run that is under way waits until it is on again. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:manage`, or a person whose role allows `workflows.admin`.
- **Answers:** 200 with [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

```http
POST /api/v1/workflows/1/pause
```

200 OK, with the [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole) as it is now, like [`GET /workflows/{id}`](#get-workflowsid).

## `POST /workflows/{id}/resume`

Turn a workflow on again. As it was published, acting as whoever published it. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:manage`, or a person whose role allows `workflows.admin`.
- **Answers:** 200 with [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

```http
POST /api/v1/workflows/1/resume
```

200 OK, with the [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole) as it is now, like [`GET /workflows/{id}`](#get-workflowsid).

## `POST /workflows/{id}/archive`

Archive a workflow. Off, out of the list, and its runs that weren’t over are stopped. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:manage`, or a person whose role allows `workflows.admin`.
- **Answers:** 200 with [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

```http
POST /api/v1/workflows/1/archive
```

200 OK, with the [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole) as it is now, like [`GET /workflows/{id}`](#get-workflowsid).

**And away for good**

```http
POST /api/v1/workflows/1/archive
```

200 OK, with the [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole) as it is now, like [`GET /workflows/{id}`](#get-workflowsid).

## `POST /workflows/{id}/restore`

Bring an archived workflow back. It comes back turned off. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:manage`, or a person whose role allows `workflows.admin`.
- **Answers:** 200 with [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

```http
POST /api/v1/workflows/1/restore
```

200 OK, with the [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole) as it is now, like [`GET /workflows/{id}`](#get-workflowsid).

## `DELETE /workflows/{id}`

Delete an archived workflow. With its versions and its runs, for good. Answers how it was. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:manage`, or a person whose role allows `workflows.admin`.
- **Answers:** 200 with [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

```http
DELETE /api/v1/workflows/1
```

200 OK, with the [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole) as it is now, like [`GET /workflows/{id}`](#get-workflowsid).

## `GET /workflows/{id}/versions`

What was published before. The newest first. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:read`, or a person whose role allows `workflows.use`.
- **Answers:** 200 with [WorkflowVersions](/docs/developers/rest/shapes#workflowversions).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

```http
GET /api/v1/workflows/1/versions
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "number": 1,
      "note": "First version",
      "published_by": 1,
      "at": "2026-12-10T17:00:00.000Z",
      "live": true
    }
  ]
}
```

## `POST /workflows/{id}/take-version`

Put an earlier version in place of the draft. It runs only once it is published. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:write`, or a person whose role allows `workflows.use`.
- **Answers:** 200 with [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

The body (`WorkflowVersionChoice`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `version` | whole number | yes | The `number` of the version. |

```http
POST /api/v1/workflows/1/take-version
{ "version": 1 }
```

200 OK, with the [WorkflowWhole](/docs/developers/rest/shapes#workflowwhole) as it is now, like [`GET /workflows/{id}`](#get-workflowsid).

## `POST /workflows/{id}/secret`

A new secret for the address another system posts to. The one before stops working at once. It is said this once, and never kept: only its fingerprint is. For one that is published, only somebody who may do all it does gets a new one, signed in from an app: whoever has the secret makes it act as its publisher. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:manage`, or a person whose role allows `workflows.admin`.
- **Answers:** 201 with [WorkflowSecret](/docs/developers/rest/shapes#workflowsecret).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

```http
POST /api/v1/workflows/1/secret
```

201 Created

```json
{ "address": "https://gear.example.org/in/workflows/start?w=1", "secret": "wf_…" }
```

## `POST /workflows/{id}/try`

Try a draft. For a person signed in from an app, with what they may see. It reads for real and changes, sends and calls nothing: it says what each step would do. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:write`, or a person whose role allows `workflows.use`.
- **Answers:** 200 with [WorkflowTry](/docs/developers/rest/shapes#workflowtry).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

```http
POST /api/v1/workflows/1/try
```

200 OK

```json
{
  "starts": true,
  "why": [],
  "end": "It got to its end.",
  "sum": "It would ask every administrator “Close early today?” and leave a note for the next person.",
  "steps": [
    {
      "step": "s1",
      "title": "Ask a person",
      "how": "would",
      "says": "Would ask every administrator “Close early today?” and wait. Here it goes on as if the answer were yes.",
      "would": {
        "kind": "question",
        "to": ["every administrator"],
        "title": "Close early today?",
        "text": "",
        "paper": null
      }
    },
    {
      "step": "s2",
      "title": "Leave a note for the next person",
      "how": "would",
      "says": "Would do it: leave a note for the next person.",
      "would": {
        "kind": "change",
        "to": [],
        "title": "Leave a note for the next person",
        "text": "",
        "paper": null
      }
    }
  ]
}
```

## `POST /workflows/{id}/start`

Start a workflow by hand. For one that is on and starts “By hand”, or on a schedule: that one runs once more, before its time, for a key with `workflows:manage`. It goes on within a minute. Send an `Idempotency-Key`, so a call that is made twice starts it once. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:write`, or a person whose role allows `workflows.use`.
- **Answers:** 201 with [WorkflowRunWhole](/docs/developers/rest/shapes#workflowrunwhole).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The workflow. |

The body (`WorkflowStart`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `answers` | object |  | What it asks first, by the key each question has in `asks`. |
| `kind` | text |  | What it is about, for one whose button stands on such a page: `booking`, `item`, `invoice` and so on. At most 40 characters. |
| `record_id` | whole number |  | And which. |

```http
POST /api/v1/workflows/1/start
```

201 Created

```json
{
  "id": 1,
  "workflow_id": 1,
  "workflow": "Close early",
  "version": 1,
  "status": "queued",
  "starts": "hand",
  "about": null,
  "started_by": null,
  "parent_run_id": null,
  "error": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "ended_at": null,
  "wake_at": null,
  "trigger": { "id": null, "form": {} },
  "steps": []
}
```

## `GET /workflow-runs`

How runs went. Kept for 90 days, and the ones that didn’t start for 7. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:read`, or a person whose role allows `workflows.use`.
- **Answers:** 200 with a list of [WorkflowRun](/docs/developers/rest/shapes#workflowrun).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `workflow_id` | whole number |  | Only this workflow’s. |
| `status` | `queued`, `running`, `waiting`, `asked`, `done`, `failed`, `cancelled`, `unsure`, `skipped` |  | Only these. The ones that didn’t start (`skipped`) come only when asked for. |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/workflow-runs?workflow_id=1
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "workflow_id": 1,
      "workflow": "Close early",
      "version": 1,
      "status": "queued",
      "starts": "hand",
      "about": null,
      "started_by": null,
      "parent_run_id": null,
      "error": "",
      "created_at": "2026-12-10T17:00:00.000Z",
      "ended_at": null,
      "wake_at": null
    }
  ],
  "next_after": null
}
```

## `GET /workflow-runs/{id}`

One run, step by step. The first 1,000 steps. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:read`, or a person whose role allows `workflows.use`.
- **Answers:** 200 with [WorkflowRunWhole](/docs/developers/rest/shapes#workflowrunwhole).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The run. |

```http
GET /api/v1/workflow-runs/1
```

200 OK

```json
{
  "id": 1,
  "workflow_id": 1,
  "workflow": "Close early",
  "version": 1,
  "status": "asked",
  "starts": "hand",
  "about": null,
  "started_by": null,
  "parent_run_id": null,
  "error": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "ended_at": null,
  "wake_at": "2026-12-10T19:00:00.000Z",
  "trigger": { "id": null, "form": {} },
  "steps": [
    {
      "id": 1,
      "step": "s1",
      "kind": "ask",
      "title": "Ask a person",
      "turn": "",
      "status": "asked",
      "error": "",
      "input": { "who": "admins", "title": "Close early today?", "n": 2, "unit": "hours" },
      "output": null,
      "began_at": "2026-12-10T17:00:00.000Z",
      "ended_at": null
    }
  ]
}
```

## `POST /workflow-runs/{id}/answer`

Answer what a workflow asks. For a person signed in from an app whom it asked. The first answer counts. It goes on within a minute. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:write`, or a person whose role allows `workflows.use`.
- **Answers:** 200 with [WorkflowRunWhole](/docs/developers/rest/shapes#workflowrunwhole).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The run. |

The body (`WorkflowAnswer`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `step_id` | whole number | yes | The `id` of the step whose status is `asked`. |
| `answer` | `yes`, `no` | yes |  |
| `note` | text |  | At most 500 characters. |

```http
POST /api/v1/workflow-runs/1/answer
{ "step_id": 1, "answer": "yes", "note": "It is snowing." }
```

200 OK, with the [WorkflowRunWhole](/docs/developers/rest/shapes#workflowrunwhole) as it is now, like [`GET /workflow-runs/{id}`](#get-workflow-runsid).

## `POST /workflow-runs/{id}/stop`

Stop a run. What it did before stays done. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:manage`, or a person whose role allows `workflows.admin`.
- **Answers:** 200 with [WorkflowRunWhole](/docs/developers/rest/shapes#workflowrunwhole).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The run. |

```http
POST /api/v1/workflow-runs/4/stop
```

200 OK, with the [WorkflowRunWhole](/docs/developers/rest/shapes#workflowrunwhole) as it is now, like [`GET /workflow-runs/{id}`](#get-workflow-runsid).

## `POST /workflow-runs/{id}/retry`

Go on with a run that failed. From the step that failed. What came before it isn’t done again. It goes on within a minute. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:manage`, or a person whose role allows `workflows.admin`.
- **Answers:** 200 with [WorkflowRunWhole](/docs/developers/rest/shapes#workflowrunwhole).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The run. |

```http
POST /api/v1/workflow-runs/2/retry
```

200 OK, with the [WorkflowRunWhole](/docs/developers/rest/shapes#workflowrunwhole) as it is now, like [`GET /workflow-runs/{id}`](#get-workflow-runsid).

## `POST /workflow-runs/{id}/settle`

Say whether a call that broke off got there. For a run whose status is `unsure`: look in the other system first. It goes on within a minute. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:manage`, or a person whose role allows `workflows.admin`.
- **Answers:** 200 with [WorkflowRunWhole](/docs/developers/rest/shapes#workflowrunwhole).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The run. |

The body (`WorkflowSettle`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `arrived` | yes or no | yes | true: the call got there, go on after it. false: it didn’t, make it again. |

```http
POST /api/v1/workflow-runs/3/settle
{ "arrived": true }
```

200 OK, with the [WorkflowRunWhole](/docs/developers/rest/shapes#workflowrunwhole) as it is now, like [`GET /workflow-runs/{id}`](#get-workflow-runsid).

## `GET /workflow-parts`

What a workflow can be made of. Every way to start and every kind of step there is now, with its boxes and what it gives to the steps after it. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:read`, or a person whose role allows `workflows.use`.
- **Answers:** 200 with [WorkflowParts](/docs/developers/rest/shapes#workflowparts).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/workflow-parts
```

200 OK

```json
{
  "triggers": [
    {
      "kind": "event",
      "label": "Something happens",
      "does": "Starts each time one of the things you choose happens in the program.",
      "group": "",
      "boxes": [
        { "key": "events", "label": "What", "type": "choice", "required": true, "options": [] },
        {
          "key": "once",
          "label": "For the same record",
          "type": "choice",
          "required": false,
          "options": [
            { "value": "each", "label": "Every time it happens" },
            { "value": "once", "label": "Only the first time" }
          ]
        }
      ],
      "gives": [{ "path": "event", "label": "What happened" }, { "path": "at", "label": "When" }]
    },
    {
      "kind": "schedule",
      "label": "On a schedule",
      "does": "Starts at times you choose, in the program’s own time zone.",
      "group": "",
      "boxes": [
        {
          "key": "every",
          "label": "How often",
          "type": "choice",
          "required": true,
          "options": [
            { "value": "5", "label": "Every 5 minutes" },
            { "value": "15", "label": "Every 15 minutes" }
          ]
        },
        { "key": "at", "label": "At", "type": "text", "required": true, "options": [] }
      ],
      "gives": [{ "path": "at", "label": "The time it was due" }]
    }
  ],
  "steps": [
    {
      "kind": "if",
      "label": "Condition",
      "does": "Goes one way when something is so, the other way when it isn’t.",
      "group": "Flow control",
      "boxes": [],
      "gives": [{ "path": "yes", "label": "Which way it went" }]
    },
    {
      "kind": "switch",
      "label": "Switch",
      "does": "Takes the first branch whose conditions hold, or “Otherwise” when none do.",
      "group": "Flow control",
      "boxes": [],
      "gives": [{ "path": "way", "label": "The branch it took" }]
    }
  ]
}
```

`triggers` had 7; two are shown. `gives` had 5; two are shown. `boxes` had 5; two are shown. `options` had 9; two are shown. `steps` had 550; two are shown.

## `GET /workflow-templates`

The ready-made workflows. 404 `not_installed` while the Workflows plugin isn’t installed.

- **Needs:** A key with `workflows:read`, or a person whose role allows `workflows.use`.
- **Answers:** 200 with [WorkflowTemplates](/docs/developers/rest/shapes#workflowtemplates).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/workflow-templates
```

200 OK

```json
{
  "data": [
    {
      "id": "tomorrow",
      "group": "At the counter",
      "title": "Tomorrow’s pickups, the evening before",
      "does": "At 5 pm it looks who picks up tomorrow. When there is anybody, the staff get a notice with the names.",
      "missing": []
    },
    {
      "id": "back-tomorrow",
      "group": "At the counter",
      "title": "Bring it back tomorrow",
      "does": "Every morning it writes to everybody whose gear is due back the next day.",
      "missing": []
    }
  ]
}
```

`data` had 71; two are shown.
