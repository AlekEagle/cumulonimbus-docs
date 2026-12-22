# Second Factor Endpoints

## GET /users/me/2fa

Get a list of second factor methods enabled for the current user.

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`SECOND_FACTOR_READ`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name     | Type   | Location | Required | Description                                                                     |
| -------- | ------ | -------- | -------- | ------------------------------------------------------------------------------- |
| `limit`  | number | query    | No       | The maximum number of second factors to return. The max and default is 50       |
| `offset` | number | query    | No       | The number of second factors to skip before returning results. The default is 0 |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/users/me/2fa
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/2fa', {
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
  - [List](/reference/structures#list)<[SecondFactor](/reference/structures#secondfactor)>

## GET /users/:id/2fa

Get a list of second factor methods enabled for the specified user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_READ_SECOND_FACTORS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name     | Type   | Location | Required | Description                                                                     |
| -------- | ------ | -------- | -------- | ------------------------------------------------------------------------------- |
| `id`     | string | path     | Yes      | The [User's ID](/api/#user-ids)                                                 |
| `limit`  | number | query    | No       | The maximum number of second factors to return. The max and default is 50       |
| `offset` | number | query    | No       | The number of second factors to skip before returning results. The default is 0 |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/2fa
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/2fa',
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
  - [List](/reference/structures#list)<[SecondFactor](/reference/structures#secondfactor)>
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)

## GET /users/me/2fa/:id

Get the specified second factor for the current user.

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`SECOND_FACTOR_READ`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name | Type   | Location | Required | Description                            |
| ---- | ------ | -------- | -------- | -------------------------------------- |
| `id` | string | path     | Yes      | The ID of the second factor to return. |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/users/me/2fa/d4e8a9c1-7b2f-4e63-8a19-3c5f0e2b7d41
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/2fa/d4e8a9c1-7b2f-4e63-8a19-3c5f0e2b7d41', {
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
  - [SecondFactor](/reference/structures#secondfactor)
- 404 Not Found
  - [InvalidSecondFactor](/reference/errors#invalidsecondfactor)

## GET /users/:uid/2fa/:id

Get the specified second factor for the specified user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_READ_SECOND_FACTORS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name  | Type   | Location | Required | Description                            |
| ----- | ------ | -------- | -------- | -------------------------------------- |
| `uid` | string | path     | Yes      | The [User's ID](/api/#user-ids)        |
| `id`  | string | path     | Yes      | The ID of the second factor to return. |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/2fa/d4e8a9c1-7b2f-4e63-8a19-3c5f0e2b7d41
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/2fa/d4e8a9c1-7b2f-4e63-8a19-3c5f0e2b7d41',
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
  - [SecondFactor](/reference/structures#secondfactor)
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)
  - [InvalidSecondFactor](/reference/errors#invalidsecondfactor)

## POST /users/me/2fa/totp

Begins the process of registering a new TOTP second factor for the current user.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_MODIFY(5)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session are not allowed in order to prevent second factors being registered without explicit user consent.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can be found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

This endpoint does not require any parameters.

**Example Requests**

::: code-group

```sh [cURL]
curl -X POST \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"password": "password"}' \
https://cumulonimbus.link/api/users/me/2fa/totp
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/2fa/totp', {
  method: 'POST',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ password: 'password' }),
});
```

:::

**Responses**

- 200 OK
  - [SecondFactorTOTPRegistration](/reference/structures#secondfactortotpregistration)

## POST /users/me/2fa/totp/confirm

Completes the process of registering a new TOTP second factor for the current user.

::: info Email Notifications
This endpoint can send a second factor enrolled email if the [`NEW_SECOND_FACTOR`](/reference/#email-preferences) notification preference is enabled. It includes a **rollback link**.
:::

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_MODIFY(5)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session are not allowed in order to prevent second factors being registered without explicit user consent.
:::

**Parameters**

| Name    | Type   | Location | Required | Description                                                                                                  |
| ------- | ------ | -------- | -------- | ------------------------------------------------------------------------------------------------------------ |
| `token` | string | body     | Yes      | The token returned from [`SecondFactorTOTPRegistration`](/reference/structures#secondfactortotpregistration) |
| `name`  | string | body     | Yes      | The name of the second factor.                                                                               |
| `code`  | string | body     | Yes      | The TOTP code to verify the second factor.                                                                   |

**Example Requests**

::: code-group

```sh [cURL]
curl -X POST \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"token": "token", "name": "name", "code": "123456"}' \
https://cumulonimbus.link/api/users/me/2fa/totp/confirm
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/2fa/totp/confirm', {
  method: 'POST',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ token: 'token', name: 'name', code: '123456' }),
});
```

:::

**Responses**

- 201 Created
  - [SecondFactorRegisterSuccess](/reference/structures#secondfactorregistersuccess)
- 400 Bad Request
  - [InvalidSecondFactorResponse](/reference/errors#invalidsecondfactorresponse) (Returned when the registration token is invalid, expired, or belongs to another user, or the TOTP code is incorrect)

## POST /users/me/2fa/webauthn

Begins the process of registering a new WebAuthn second factor for the current user.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_MODIFY(5)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session are not allowed in order to prevent second factors being registered without explicit user consent.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can be found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

This endpoint does not require any parameters.

**Example Requests**

::: code-group

```sh [cURL]
curl -X POST \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"password": "password"}' \
https://cumulonimbus.link/api/users/me/2fa/webauthn
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/2fa/webauthn', {
  method: 'POST',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ password: 'password' }),
});
```

:::

**Responses**

- 200 OK
  - [SecondFactorWebAuthnRegistration](/reference/structures#secondfactorwebauthnregistration)

## POST /users/me/2fa/webauthn/confirm

Completes the process of registering a new WebAuthn second factor for the current user.

::: info Email Notifications
This endpoint can send a second factor enrolled email if the [`NEW_SECOND_FACTOR`](/reference/#email-preferences) notification preference is enabled. It includes a **rollback link**.
:::

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_MODIFY(5)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.

:::

::: warning Scoped Session
Requests to this endpoint using a scoped session are not allowed in order to prevent second factors being registered without explicit user consent.
:::

**Parameters**

| Name       | Type   | Location | Required | Description                                                                                                          |
| ---------- | ------ | -------- | -------- | -------------------------------------------------------------------------------------------------------------------- |
| `token`    | string | body     | Yes      | The token returned from [`SecondFactorWebAuthnRegistration`](/reference/structures#secondfactorwebauthnregistration) |
| `name`     | string | body     | Yes      | The name of the second factor.                                                                                       |
| `response` | object | body     | Yes      | The response from the WebAuthn registration.                                                                         |

**Example Requests**

::: code-group

```sh [cURL]
curl -X POST \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"token": "token", "name": "name", "response": {}}' \
https://cumulonimbus.link/api/users/me/2fa/webauthn/confirm
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/2fa/webauthn/confirm', {
  method: 'POST',
  headers: {
    'Authorization': 'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    token: 'token
    name: 'name',
    response: {}
  }),
});
```

:::

**Responses**

- 201 Created
  - [SecondFactorRegisterSuccess](/reference/structures#secondfactorregistersuccess)
- 400 Bad Request
  - [InvalidSecondFactorResponse](/reference/errors#invalidsecondfactorresponse) (Returned when the registration token is invalid, expired, or belongs to another user, or the WebAuthn response can't be verified)

## POST /users/me/2fa/backup

Regenerate backup codes for the current user. You must have at least one second factor enabled to use this endpoint.

::: info Email Notifications
This endpoint can send a backup codes rotated email if the [`NEW_BACKUP_CODES`](/reference/#email-preferences) notification preference is enabled. It includes a **rollback link**.
:::

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_MODIFY(5)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session are not allowed in order to prevent second factors being registered without explicit user consent.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can be found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

This endpoint does not require any parameters.

**Example Requests**

::: code-group

```sh [cURL]
curl -X POST \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"password": "password"}' \
https://cumulonimbus.link/api/users/me/2fa/backup
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/2fa/backup', {
  method: 'POST',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ password: 'password' }),
});
```

:::

**Responses**

- 201 Created
  - [SecondFactorBackupRegisterSuccess](/reference/structures#secondfactorbackupregistersuccess)

## DELETE /users/me/2fa/:id

Deletes the specified second factor for the current user.

::: info Email Notifications
This endpoint can send a second factor removed email if the [`DELETED_SECOND_FACTOR`](/reference/#email-preferences) notification preference is enabled. It includes a **rollback link**.
:::

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_MODIFY(5)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session are not allowed in order to prevent second factors being registered without explicit user consent.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can be found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

| Name | Type   | Location | Required | Description                            |
| ---- | ------ | -------- | -------- | -------------------------------------- |
| `id` | string | path     | Yes      | The ID of the second factor to delete. |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"password": "password"}' \
https://cumulonimbus.link/api/users/me/2fa/d4e8a9c1-7b2f-4e63-8a19-3c5f0e2b7d41
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/2fa/d4e8a9c1-7b2f-4e63-8a19-3c5f0e2b7d41', {
  method: 'DELETE',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ password: 'password' }),
});
```

:::

**Responses**

- 200 OK
  - [DeleteSecondFactor](/reference/successes#deletesecondfactor)
- 404 Not Found
  - [InvalidSecondFactor](/reference/errors#invalidsecondfactor)

## DELETE /users/:uid/2fa/:id

Deletes the specified second factor for the specified user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_SECOND_FACTORS`](/reference/#session-scopes) scope.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can be found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

| Name  | Type   | Location | Required | Description                            |
| ----- | ------ | -------- | -------- | -------------------------------------- |
| `uid` | string | path     | Yes      | The [User's ID](/api/#user-ids)        |
| `id`  | string | path     | Yes      | The ID of the second factor to delete. |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"password": "password"}' \
https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/2fa/d4e8a9c1-7b2f-4e63-8a19-3c5f0e2b7d41
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/2fa/d4e8a9c1-7b2f-4e63-8a19-3c5f0e2b7d41',
  {
    method: 'DELETE',
    headers: {
      'Authorization':
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ password: 'password' }),
  },
);
```

:::

**Responses**

- 200 OK
  - [DeleteSecondFactor](/reference/successes#deletesecondfactor)
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)
  - [InvalidSecondFactor](/reference/errors#invalidsecondfactor)

## DELETE /users/me/2fa

Deletes the provided second factors for the current user.

::: info Email Notifications
This endpoint can send a second factors removed email if the [`DELETED_SECOND_FACTOR`](/reference/#email-preferences) notification preference is enabled. It includes a **lockdown link**.
:::

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_MODIFY(5)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session are not allowed in order to prevent second factors being removed without explicit user consent.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can be found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is `5` request(s) per `24` hour(s) per user. Requests that are responded to with error code(s) `500 Internal Server Error` do not counted towards this ratelimit.
:::

**Parameters**

| Name       | Type     | Location | Required           | Description                                                       |
| ---------- | -------- | -------- | ------------------ | ----------------------------------------------------------------- |
| `ids`      | string[] | body     | yes                | The IDs of the second factors to delete                           |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"ids":["2eb87919-4601-48e5-af06-81472c48511a","7f552a6c-6c87-47a2-ac4b-6070660a8858"],"password":"your-password"}' \
https://cumulonimbus.link/api/users/me/2fa
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/2fa', {
  method: 'DELETE',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    ids: [
      '2eb87919-4601-48e5-af06-81472c48511a',
      '7f552a6c-6c87-47a2-ac4b-6070660a8858',
    ],
    password: 'your-password',
  }),
});
```

:::

**Responses**

- 200 OK
  - [DeleteSecondFactors](/reference/successes#deletesecondfactors)

## DELETE /users/:uid/2fa

Deletes the specified second factors for the provided user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_SECOND_FACTORS`](/reference/#session-scopes) scope.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can be found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

| Name       | Type     | Location | Required           | Description                                                       |
| ---------- | -------- | -------- | ------------------ | ----------------------------------------------------------------- |
| `ids`      | string[] | body     | yes                | The IDs of the second factors to delete                           |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"ids":["2eb87919-4601-48e5-af06-81472c48511a","7f552a6c-6c87-47a2-ac4b-6070660a8858"],"password":"your-password"}' \
https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/2fa
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/2fa',
  {
    method: 'DELETE',
    headers: {
      'Authorization':
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ids: [
        '2eb87919-4601-48e5-af06-81472c48511a',
        '7f552a6c-6c87-47a2-ac4b-6070660a8858',
      ],
      password: 'your-password',
    }),
  },
);
```

:::

**Responses**

- 200 OK
  - [DeleteSecondFactors](/reference/successes#deletesecondfactors)
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)

## DELETE /users/me/2fa/all

Deletes all second factors for the current user.

::: info Email Notifications
This endpoint can send a second factors removed email if the [`DELETED_SECOND_FACTOR`](/reference/#email-preferences) notification preference is enabled. It includes a **lockdown link**.
:::

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_MODIFY(5)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session are not allowed in order to prevent second factors being removed without explicit user consent.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can be found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

This endpoint does not require any parameters.

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
https://cumulonimbus.link/api/users/me/2fa/all
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/users/me/2fa/all', {
  method: 'DELETE',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
});
```

:::

**Responses**

- 200 OK
  - [DeleteSecondFactors](/reference/successes#deletesecondfactors)

## DELETE /users/:uid/2fa/all

Deletes all second factors for the specified user.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_SECOND_FACTORS`](/reference/#session-scopes) scope.
:::

::: warning Identity Reverification
This endpoint will require you to provide your password to confirm it's you. More information can be found in the [Identity Reverification](/reference/#identity-reverification) section.
:::

**Parameters**

| Name  | Type   | Location | Required | Description                     |
| ----- | ------ | -------- | -------- | ------------------------------- |
| `uid` | string | path     | Yes      | The [User's ID](/api/#user-ids) |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/2fa/all
```

```js [JS Fetch]
fetch(
  'https://cumulonimbus.link/api/users/5b1b7805-345e-42a9-9195-e5f270856a99/2fa/all',
  {
    method: 'DELETE',
    headers: {
      'Authorization':
        'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
      'Content-Type': 'application/json',
    },
  },
);
```

:::

**Responses**

- 200 OK
  - [DeleteSecondFactors](/reference/successes#deletesecondfactors)
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)
