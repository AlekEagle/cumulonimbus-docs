# File Endpoints

## GET /files

Fetch all files stored on Cumulonimbus.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_READ_FILES`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name     | Type   | Location | Required | Description                                                                |
| -------- | ------ | -------- | -------- | -------------------------------------------------------------------------- |
| `limit`  | number | query    | No       | The maximum number of files to return. The default and maximum value is 50 |
| `offset` | number | query    | No       | The offset to start from when returning files. The default value is 0      |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
"https://cumulonimbus.link/api/files?limit=5&offset=0"
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/files?limit=5&offset=0', {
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
  - [List](/reference/structures#list)<[File](/reference/structures#file)>

## GET /users/:uid/files

Fetch files owned by the specified user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_READ_FILES`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name     | Type   | Location | Required | Description                                                                |
| -------- | ------ | -------- | -------- | -------------------------------------------------------------------------- |
| `uid`    | string | path     | Yes      | The [User's ID](/api/#user-ids).                                           |
| `limit`  | number | query    | No       | The maximum number of files to return. The default and maximum value is 50 |
| `offset` | number | query    | No       | The offset to start from when returning files. The default value is 0      |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
"https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files?limit=5&offset=0"
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files?limit=5&offset=0',
  {
    method: 'GET',
    headers: {
      Authorization:
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    },
  },
);
```

:::

**Responses**

- 200 OK
  - [List](/reference/structures#list)<[File](/reference/structures#file)>
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)

## GET /users/me/files

Fetch files owned by the authenticated user.

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`FILE_READ`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name     | Type   | Location | Required | Description                                                                |
| -------- | ------ | -------- | -------- | -------------------------------------------------------------------------- |
| `limit`  | number | query    | No       | The maximum number of files to return. The default and maximum value is 50 |
| `offset` | number | query    | No       | The offset to start from when returning files. The default value is 0      |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
"https://cumulonimbus.link/api/users/me/files?limit=5&offset=0&uid=me"
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/files?limit=5&offset=0&uid=me', {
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
  - [List](/reference/structures#list)<[File](/reference/structures#file)>

## GET /files/:id

Arbitrarily fetch a file by its ID, regardless of ownership.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_READ_FILES`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name | Type   | Location | Required | Description |
| ---- | ------ | -------- | -------- | ----------- |
| `id` | string | path     | Yes      | The file ID |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
"https://cumulonimbus.link/api/files/abcdefghij.png"
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/files/abcdefghij.png', {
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
  - [File](/reference/structures#file)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile)

## GET /users/:uid/files/:id

Fetch a file owned by a specific user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_READ_FILES`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name  | Type   | Location | Required | Description   |
| ----- | ------ | -------- | -------- | ------------- |
| `uid` | string | path     | Yes      | The User's ID |
| `id`  | string | path     | Yes      | The file ID   |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
"https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/abcdefghij.png"
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/abcdefghij.png',
  {
    method: 'GET',
    headers: {
      Authorization:
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    },
  },
);
```

:::

**Responses**

- 200 OK
  - [File](/reference/structures#file)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile)

## GET /users/me/files/:id

Fetch a file owned by the authenticated user.

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`FILE_READ`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name | Type   | Location | Required | Description |
| ---- | ------ | -------- | -------- | ----------- |
| `id` | string | path     | Yes      | The file ID |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
"https://cumulonimbus.link/api/users/me/files/abcdefghij.png"
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/files/abcdefghij.png', {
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
  - [File](/reference/structures#file)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile)

## PUT /users/:uid/files/:id/name

Update a file's display name that is owned by a specific user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_FILES`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name   | Type   | Location | Required | Description          |
| ------ | ------ | -------- | -------- | -------------------- |
| `uid`  | string | path     | Yes      | The User's ID        |
| `id`   | string | path     | Yes      | The file ID          |
| `name` | string | body     | Yes      | The new display name |

**Example Requests**

::: code-group

```sh [cURL]
curl -X PUT \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"name": "My File"}' \
"https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/abcdefghij.png/name"
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/abcdefghij.png/name',
  {
    method: 'PUT',
    headers: {
      'Authorization':
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: 'My File',
    }),
  },
);
```

:::

**Responses**

- 200 OK
  - [File](/reference/structures#file)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile)

## PUT /users/me/files/:id/name

Update a file's display name that is owned by the authenticated user.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `FILE_MODIFY(2)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`FILE_MODIFY`](/reference/#session-scopes) scope.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is 20 requests per hour per user. Requests that are responded to with error code `500 Internal Server Error` are not counted towards this ratelimit.
:::

**Parameters**

| Name   | Type   | Location | Required | Description          |
| ------ | ------ | -------- | -------- | -------------------- |
| `id`   | string | path     | Yes      | The file ID          |
| `name` | string | body     | Yes      | The new display name |

**Example Requests**

::: code-group

```sh [cURL]
curl -X PUT \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"name": "My File"}' \
"https://cumulonimbus.link/api/users/me/files/abcdefghij.png/name"
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/files/abcdefghij.png/name', {
  method: 'PUT',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'My File',
  }),
});
```

:::

**Responses**

- 200 OK
  - [File](/reference/structures#file)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile)

## DELETE /users/:uid/files/:id/name

Delete a file's display name that is owned by a specific user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_FILES`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name  | Type   | Location | Required | Description   |
| ----- | ------ | -------- | -------- | ------------- |
| `uid` | string | path     | Yes      | The User's ID |
| `id`  | string | path     | Yes      | The file ID   |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
"https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/abcdefghij.png/name"
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/abcdefghij.png/name',
  {
    method: 'DELETE',
    headers: {
      Authorization:
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    },
  },
);
```

:::

**Responses**

- 200 OK
  - [File](/reference/structures#file)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile)

## DELETE /users/me/files/:id/name

Delete a file's display name that is owned by the authenticated user.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `FILE_MODIFY(2)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`FILE_MODIFY`](/reference/#session-scopes) scope.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is 20 requests per hour per user. Requests that are responded to with error code `500 Internal Server Error` are not counted towards this ratelimit.
:::

**Parameters**

| Name | Type   | Location | Required | Description |
| ---- | ------ | -------- | -------- | ----------- |
| `id` | string | path     | Yes      | The file ID |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
"https://cumulonimbus.link/api/users/me/files/abcdefghij.png/name"
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/files/abcdefghij.png/name', {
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
  - [File](/reference/structures#file)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile)

## PUT /users/:uid/files/:id/extension

Update a file's extension that is owned by a specific user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_FILES`](/reference/#session-scopes) scope.
:::

::: warning Warning
Since the file extension is part of the file's ID, changing the extension will change the file's ID. This means that any links to the file will no longer work.
:::

::: tip Note
When a file's extension is changed, it is logged to the server's logs, that way staff can use this information to help improve the file type detection.
:::

**Parameters**

| Name        | Type   | Location | Required | Description            |
| ----------- | ------ | -------- | -------- | ---------------------- |
| `uid`       | string | path     | Yes      | The User's ID          |
| `id`        | string | path     | Yes      | The file ID            |
| `extension` | string | body     | Yes      | The new file extension |

**Example Requests**

::: code-group

```sh [cURL]
curl -X PUT \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"extension": "png"}' \
"https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/abcdefghij.png/extension"
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/abcdefghij.png/extension',
  {
    method: 'PUT',
    headers: {
      'Authorization':
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      extension: 'png',
    }),
  },
);
```

:::

**Responses**

- 200 OK
  - [File](/reference/structures#file)
- 400 Bad Request
  - [InvalidFile](/reference/errors#invalidfile) (Returned when the provided extension is invalid)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile)

## PUT /users/me/files/:id/extension

Update a file's extension that is owned by the authenticated user.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `FILE_MODIFY(2)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`FILE_MODIFY`](/reference/#session-scopes) scope.
:::

::: warning Warning
Since the file extension is part of the file's ID, changing the extension will change the file's ID. This means that any links to the file will no longer work.
:::

::: tip Note
When a file's extension is changed, it is logged to the server's logs, that way staff can use this information to help improve the file type detection.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is 20 requests per hour per user. Requests that are responded to with error code `500 Internal Server Error` are not counted towards this ratelimit.
:::

**Parameters**

| Name        | Type   | Location | Required | Description            |
| ----------- | ------ | -------- | -------- | ---------------------- |
| `id`        | string | path     | Yes      | The file ID            |
| `extension` | string | body     | Yes      | The new file extension |

**Example Requests**

::: code-group

```sh [cURL]
curl -X PUT \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"extension": "png"}' \
"https://cumulonimbus.link/api/users/me/files/abcdefghij.png/extension"
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/files/abcdefghij.png/extension', {
  method: 'PUT',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    extension: 'png',
  }),
});
```

:::

**Responses**

- 200 OK
  - [File](/reference/structures#file)
- 400 Bad Request
  - [InvalidFile](/reference/errors#invalidfile) (Returned when the provided extension is invalid)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile)

## DELETE /users/:uid/files/:id

Delete a file owned by a specific user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_FILES`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name  | Type   | Location | Required | Description   |
| ----- | ------ | -------- | -------- | ------------- |
| `uid` | string | path     | Yes      | The User's ID |
| `id`  | string | path     | Yes      | The file ID   |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
"https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/abcdefghij.png"
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/abcdefghij.png',
  {
    method: 'DELETE',
    headers: {
      Authorization:
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    },
  },
);
```

:::

**Responses**

- 200 OK
  - [DeleteFile](/reference/successes#deletefile)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile)

## DELETE /users/me/files/:id

Delete a file owned by the authenticated user.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `FILE_DELETE(3)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`FILE_MODIFY`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name | Type   | Location | Required | Description |
| ---- | ------ | -------- | -------- | ----------- |
| `id` | string | path     | Yes      | The file ID |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
"https://cumulonimbus.link/api/users/me/files/abcdefghij.png"
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/files/abcdefghij.png', {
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
  - [DeleteFile](/reference/successes#deletefile)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile)

## DELETE /users/:uid/files

Delete multiple files owned by a specific user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_FILES`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name  | Type     | Location | Required | Description   |
| ----- | -------- | -------- | -------- | ------------- |
| `uid` | string   | path     | Yes      | The User's ID |
| `ids` | string[] | body     | Yes      | The file IDs  |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"ids":["abcdefghij.png","klmnopqrst.png"]}' \
"https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files"
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files',
  {
    method: 'DELETE',
    headers: {
      'Authorization':
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ids: ['abcdefghij.png', 'klmnopqrst.png'],
    }),
  },
);
```

:::

**Responses**

- 200 OK
  - [DeleteFiles](/reference/successes#deletefiles)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile) (Returned when none of the provided files exist)

## DELETE /users/me/files

Delete multiple files owned by the authenticated user.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `FILE_DELETE(3)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`FILE_MODIFY`](/reference/#session-scopes) scope.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is 20 requests per 6 hours per user. Requests that are responded to with error codes `400 Bad Request`, `404 Not Found`, and `500 Internal Server Error` are not counted towards this ratelimit.
:::

**Parameters**

| Name  | Type     | Location | Required | Description  |
| ----- | -------- | -------- | -------- | ------------ |
| `ids` | string[] | body     | Yes      | The file IDs |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"ids":["abcdefghij.png","klmnopqrst.png"]}' \
"https://cumulonimbus.link/api/users/me/files"
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/files', {
  method: 'DELETE',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    ids: ['abcdefghij.png', 'klmnopqrst.png'],
  }),
});
```

:::

**Responses**

- 200 OK
  - [DeleteFiles](/reference/successes#deletefiles)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile) (Returned when none of the provided files exist)

## DELETE /files

Arbitrarily delete a list of files by ID, regardless of ownership.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_FILES`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name  | Type     | Location | Required | Description  |
| ----- | -------- | -------- | -------- | ------------ |
| `ids` | string[] | body     | Yes      | The file IDs |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"ids":["abcdefghij.png","klmnopqrst.png"]}' \
"https://cumulonimbus.link/api/files"
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/files', {
  method: 'DELETE',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    ids: ['abcdefghij.png', 'klmnopqrst.png'],
  }),
});
```

:::

**Responses**

- 200 OK
  - [DeleteFiles](/reference/successes#deletefiles)
- 404 Not Found
  - [InvalidFile](/reference/errors#invalidfile) (Returned when none of the provided files exist)

## DELETE /users/:uid/files/all

Deletes all files owned by the user specified.

::: info Email Notifications
Once the files deletion finishes, this endpoint sends a files deletion email to the user's email address indicating whether the deletion succeeded, noting that a staff member requested the deletion. This email cannot be unsubscribed from.
:::

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session are not allowed in order to prevent mass deletion of files without explicit user consent.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

| Name  | Type   | Location | Required | Description                      |
| ----- | ------ | -------- | -------- | -------------------------------- |
| `uid` | string | path     | Yes      | The [User's ID](/api/#user-ids). |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"password":"password"}' \
"https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/all"
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/files/all',
  {
    method: 'DELETE',
    headers: {
      'Authorization':
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      password: 'password',
    }),
  },
);
```

:::

**Responses**

- 202 Accepted
  - [DeleteFiles](/reference/successes#deletefiles)
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)

## DELETE /users/me/files/all

Deletes all files owned by the authenticated user.

::: info Email Notifications
Once the files deletion finishes, this endpoint sends a files deletion email to the user's email address, indicating whether the deletion succeeded or failed. This email cannot be unsubscribed from.
:::

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `FILE_DELETE(3)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session are not allowed in order to prevent mass deletion of files without explicit user consent.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is 1 request per 7 days per user. Requests that are responded to with error codes `404 Not Found`, and `500 Internal Server Error` are not counted towards this ratelimit.
:::

**Parameters**

There are no parameters for this endpoint.

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"password":"password"}' \
"https://cumulonimbus.link/api/users/me/files/all"
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/files/all', {
  method: 'DELETE',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    password: 'password',
  }),
});
```

:::

**Responses**

- 202 Accepted
  - [DeleteFiles](/reference/successes#deletefiles)

## POST /upload

Uploads a file to the server.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `FILE_CREATE(1)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`UPLOAD_FILE`](/reference/#session-scopes) scope.
:::

::: danger Email Verification Requirement
A verified email is required to upload files.
:::

**Parameters**

| Name   | Type | Location | Required | Description |
| ------ | ---- | -------- | -------- | ----------- |
| `file` | file | body     | Yes      | The file    |

::: warning Request Content-Type
To upload a file, you must use the `multipart/form-data` content type.
:::

**Example Requests**

::: code-group

```sh [cURL]
curl -X POST \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-F "file=@/path/to/file.png" \
"https://cumulonimbus.link/api/upload"
```

```js [JS Fetch]
const formData = new FormData();
formData.append('file', file);

fetch('https://cumulonimbus.link/api/upload', {
  method: 'POST',
  headers: {
    Authorization:
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
  },
  body: formData,
});
```

:::

**Responses**

- 201 Created
  - [SuccessfulUpload](/reference/structures#successfulupload)
- 403 Forbidden
  - [EmailNotVerified](/reference/errors#emailnotverified)
- 413 Payload Too Large
  - [BodyTooLarge](/reference/errors#bodytoolarge) (Returned when the uploaded file exceeds the maximum allowed file size)
