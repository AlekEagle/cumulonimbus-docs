# Kill Switch Endpoints

## GET /killswitches

Get all kill switches and their status.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_KILLSWITCHES`](/reference/#session-scopes) scope.
:::

**Parameters**

There are no parameters for this endpoint.

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/killswitches
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/killswitches', {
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
  - [List](/reference/structures#list)<[KillSwitch](/reference/structures#killswitch)>

## PUT /killswitches/:id

Enable a kill switch.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_KILLSWITCHES`](/reference/#session-scopes) scope.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

| Name       | Type   | Location | Required           | Description                                                       |
| ---------- | ------ | -------- | ------------------ | ----------------------------------------------------------------- |
| `id`       | string | path     | yes                | The ID of the [kill switch](/reference/#kill-switches) to enable. |

**Example Requests**

::: code-group

```sh [cURL]
curl -X PUT \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-d '{"password": "your-password"}' \
https://cumulonimbus.link/api/killswitches/0 # Password is required for identity reverification.
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/killswitches/0', {
  method: 'PUT',
  headers: {
    Authorization:
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
  },
  body: JSON.stringify({
    password: 'your-password', // Required for identity reverification.
  }),
});
```

:::

**Responses**

- 200 OK
  - [List](/reference/structures#list)<[KillSwitch](/reference/structures#killswitch)>

## DELETE /killswitches/:id

Disable a kill switch.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_KILLSWITCHES`](/reference/#session-scopes) scope.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

| Name       | Type   | Location | Required           | Description                                                        |
| ---------- | ------ | -------- | ------------------ | ------------------------------------------------------------------ |
| `id`       | string | path     | yes                | The ID of the [kill switch](/reference/#kill-switches) to disable. |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-d '{"password": "your-password"}' \
https://cumulonimbus.link/api/killswitches/0 # Password is required for identity reverification.
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/killswitches/0', {
  method: 'DELETE',
  headers: {
    Authorization:
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
  },
  body: JSON.stringify({
    password: 'your-password', // Required for identity reverification.
  }),
});
```

:::

**Responses**

- 200 OK
  - [List](/reference/structures#list)<[KillSwitch](/reference/structures#killswitch)>

## DELETE /killswitches

Disable all kill switches.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_KILLSWITCHES`](/reference/#session-scopes) scope.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

There are no parameters for this endpoint.

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-d '{"password": "your-password"}' \
https://cumulonimbus.link/api/killswitches # Password is required for identity reverification.
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/killswitches', {
  method: 'DELETE',
  headers: {
    Authorization:
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
  },
  body: JSON.stringify({
    password: 'your-password', // Required for identity reverification.
  }),
});
```

:::

**Responses**

- 200 OK
  - [List](/reference/structures#list)<[KillSwitch](/reference/structures#killswitch)>
