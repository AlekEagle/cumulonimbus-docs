# Instruction Endpoints

## GET /instructions

Returns a list of all instructions.

**Parameters**

| Name     | Type    | Location | Required | Description                                                                 |
| -------- | ------- | -------- | -------- | --------------------------------------------------------------------------- |
| `limit`  | integer | query    | No       | The maximum number of instructions to return. The default and maximum is 50 |
| `offset` | integer | query    | No       | The offset to start from. The default is 0                                  |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/instructions
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/instructions', {
  method: 'GET',
  headers: {
    Authorization:
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
  },
});
```

:::

**Responses**

- 200 OK
  - [List](/reference/structures#list)<[Instruction](/reference/structures#instruction)>

## GET /instructions/:id

Returns a single instruction.

**Parameters**

| Name | Type   | Location | Required | Description |
| ---- | ------ | -------- | -------- | ----------- |
| `id` | string | path     | Yes      | The ID      |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/instructions/generic-service
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/instructions/generic-service', {
  method: 'GET',
  headers: {
    Authorization:
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
  },
});
```

:::

**Responses**

- 200 OK
  - [Instruction](/reference/structures#instruction)
- 404 Not Found
  - [InvalidInstruction](/reference/errors#invalidinstruction)

## POST /instructions

Creates a new instruction.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_INSTRUCTIONS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name          | Type                                                       | Location | Required | Description      |
| ------------- | ---------------------------------------------------------- | -------- | -------- | ---------------- |
| `name`        | string                                                     | body     | Yes      | The display name |
| `description` | string                                                     | body     | Yes      | The description  |
| `steps`       | [InstructionStep](/reference/structures#instructionstep)[] | body     | Yes      | The steps        |

**Example Requests**

::: code-group

```sh [cURL]
curl -X POST \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"name":"Generic Service","description":"A generic service","steps":[{"action":"DOWNLOAD_CONFIG_FILE","content":"Click me to download the configuration file!"},{"action":"COPY_TOKEN_TO_CLIPBOARD","content":"Copy the token to your clipboard."},{"action":"OPEN_URL","content":"Open the following URL.","url":"https://example.com"},{"action":"NOOP","content":"Run the file provided."}]}' \
https://cumulonimbus.link/api/instructions
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/instructions', {
  method: 'POST',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Generic Service',
    description: 'A generic service',
    steps: [
      {
        action: 'DOWNLOAD_CONFIG_FILE',
        content: 'Click me to download the configuration file!',
        file: {
          name: 'generic-service.sh',
          content: '#!/bin/bash\necho "Hello, World!"',
        },
      },
      {
        action: 'COPY_TOKEN_TO_CLIPBOARD',
        content: 'Copy the token to your clipboard.',
      },
      {
        action: 'OPEN_URL',
        content: 'Open the following URL.',
        url: 'https://example.com',
      },
      {
        action: 'NOOP',
        content: 'Run the file provided.',
      },
    ],
  }),
});
```

:::

**Responses**

- 201 Created
  - [Instruction](/reference/structures#instruction)
- 400 Bad Request
  - [InvalidInstruction](/reference/errors#invalidinstruction) (Returned when the provided name doesn't produce a valid ID, or a step has an invalid action)
- 409 Conflict
  - [InstructionExists](/reference/errors#instructionexists)

## PUT /instructions/:id/name

Updates the name of an instruction.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_INSTRUCTIONS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name   | Type   | Location | Required | Description |
| ------ | ------ | -------- | -------- | ----------- |
| `id`   | string | path     | Yes      | The ID      |
| `name` | string | body     | Yes      | The name    |

**Example Requests**

::: code-group

```sh [cURL]
curl -X PUT \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"name":"Generic Service"}' \
https://cumulonimbus.link/api/instructions/generic-service/name
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/instructions/generic-service/name', {
  method: 'PUT',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Generic Service',
  }),
});
```

:::

**Responses**

- 200 OK
  - [Instruction](/reference/structures#instruction)
- 404 Not Found
  - [InvalidInstruction](/reference/errors#invalidinstruction)

## PUT /instructions/:id/description

Updates the description of an instruction.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_INSTRUCTIONS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name          | Type   | Location | Required | Description     |
| ------------- | ------ | -------- | -------- | --------------- |
| `id`          | string | path     | Yes      | The ID          |
| `description` | string | body     | Yes      | The description |

**Example Requests**

::: code-group

```sh [cURL]
curl -X PUT \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"description":"A generic service"}' \
https://cumulonimbus.link/api/instructions/generic-service/description
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/instructions/generic-service/description',
  {
    method: 'PUT',
    headers: {
      'Authorization':
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      description: 'A generic service',
    }),
  },
);
```

:::

**Responses**

- 200 OK
  - [Instruction](/reference/structures#instruction)
- 404 Not Found
  - [InvalidInstruction](/reference/errors#invalidinstruction)

## PUT /instructions/:id/steps

Updates the steps of an instruction.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_INSTRUCTIONS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name    | Type                                                       | Location | Required | Description |
| ------- | ---------------------------------------------------------- | -------- | -------- | ----------- |
| `id`    | string                                                     | path     | Yes      | The ID      |
| `steps` | [InstructionStep](/reference/structures#instructionstep)[] | body     | Yes      | The steps   |

**Example Requests**

::: code-group

```sh [cURL]
curl -X PUT \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"steps":[{"action":"DOWNLOAD_CONFIG_FILE","content":"Click me to download the configuration file!"},{"action":"COPY_TOKEN_TO_CLIPBOARD","content":"Copy the token to your clipboard."},{"action":"OPEN_URL","content":"Open the following URL.","url":"https://example.com"},{"action":"NOOP","content":"Run the file provided."}]}' \
https://cumulonimbus.link/api/instructions/generic-service/steps
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/instructions/generic-service/steps', {
  method: 'PUT',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    steps: [
      {
        action: 'DOWNLOAD_CONFIG_FILE',
        content: 'Click me to download the configuration file!',
        file: {
          name: 'generic-service.sh',
          content: '#!/bin/bash\necho "Hello, World!"',
        },
      },
      {
        action: 'COPY_TOKEN_TO_CLIPBOARD',
        content: 'Copy the token to your clipboard.',
      },
      {
        action: 'OPEN_URL',
        content: 'Open the following URL.',
        url: 'https://example.com',
      },
      {
        action: 'NOOP',
        content: 'Run the file provided.',
      },
    ],
  }),
});
```

:::

**Responses**

- 200 OK
  - [Instruction](/reference/structures#instruction)
- 404 Not Found
  - [InvalidInstruction](/reference/errors#invalidinstruction)

## DELETE /instructions/:id

Deletes an instruction.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_INSTRUCTIONS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name | Type   | Location | Required | Description |
| ---- | ------ | -------- | -------- | ----------- |
| `id` | string | path     | Yes      | The ID      |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/instructions/generic-service
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/instructions/generic-service', {
  method: 'DELETE',
  headers: {
    Authorization:
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
  },
});
```

:::

**Responses**

- 200 OK
  - [DeleteInstruction](/reference/successes#deleteinstruction)
- 404 Not Found
  - [InvalidInstruction](/reference/errors#invalidinstruction)

## DELETE /instructions

Deletes multiple instructions.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_INSTRUCTIONS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name  | Type     | Location | Required | Description |
| ----- | -------- | -------- | -------- | ----------- |
| `ids` | string[] | body     | Yes      | The IDs     |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"ids": ["generic-service", "generic-service-2"]}' \
https://cumulonimbus.link/api/instructions
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/instructions', {
  method: 'DELETE',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ ids: ['generic-service', 'generic-service-2'] }),
});
```

:::

**Responses**

- 200 OK
  - [DeleteInstructions](/reference/successes#deleteinstructions)
- 404 Not Found
  - [InvalidInstruction](/reference/errors#invalidinstruction) (Returned when none of the provided instructions exist)
