# Account Recovery Endpoints

## POST /request-password-reset

Requests a password reset for the specified account.

::: info Email Notifications
This endpoint sends a password reset email. This email cannot be unsubscribed from. If the [`PASSWORD_RESET_REQUEST`](/reference/#email-preferences) notification preference is disabled, the request will fail with the error [PasswordResetsDisabled](/reference/errors#passwordresetsdisabled) unless the account is in lockdown.
:::

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_REQUEST_PASSWORD_RESET(9)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is `3` request(s) per `24` hour(s) per IP address, with a burst limit of `1` request per `1` minute(s). Requests that are responded to with error code(s) `500 Internal Server Error` are not counted towards this ratelimit.
:::

**Parameters**

| Name       | Type   | Location | Required | Description                            |
| ---------- | ------ | -------- | -------- | -------------------------------------- |
| `username` | string | body     | Yes      | The username of the account to recover |

**Example Requests**

::: code-group

```sh [cURL]
curl -X POST \
-H "Content-Type: application/json" \
-d '{"username": "alekeagle"}' \
https://cumulonimbus.link/api/request-password-reset
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/request-password-reset', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    username: 'alekeagle',
  }),
});
```

:::

**Responses**

- 201 Created
  - [SendPasswordReset](/reference/successes#sendpasswordreset)
- 400 Bad Request
  - [InvalidUsername](/reference/errors#invalidusername)
- 403 Forbidden
  - [PasswordResetsDisabled](/reference/errors#passwordresetsdisabled) (Returned when password resets are disabled for the account unless the account is locked down)
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)

## PUT /password-reset

Resets the password for the specified account using the provided reset token.

::: info Email Notifications
This endpoint sends a password reset complete email. This email cannot be unsubscribed from. It includes a **lockdown link**.
:::

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_PERFORM_PASSWORD_RESET(10)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is `3` request(s) per `24` hour(s) per IP address, with a burst limit of `1` request per `1` minute(s). Requests that are responded to with error code(s) `500 Internal Server Error` are not counted towards this ratelimit.
:::

**Parameters**

| Name             | Type    | Location | Required | Description                                             |
| ---------------- | ------- | -------- | -------- | ------------------------------------------------------- |
| `token`          | string  | body     | Yes      | The password reset token received via email             |
| `password`       | string  | body     | Yes      | The new password for the account                        |
| `revokeSessions` | boolean | body     | No       | Whether to revoke all existing sessions for the account |

**Example Requests**

::: code-group

```sh [cURL]
curl -X PUT \
-H "Content-Type: application/json" \
-d '{"token": "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiUEFTU1dPUkRfUkVTRVQiLCJpYXQiOjE3OTcyNzEwMjQsImlzcyI6Imh0dHA6Ly9sb2NhbGhvc3Q6NTE3MyIsImp0aSI6ImZmYzJkNGJiLWU0YzMtNDFmOC1hNThkLWViNzM0MjMyZjZjMSIsInN1YiI6IjViMWI3ODA1LTM0NWUtNDJhOS05MTk1LWU1ZjI3MDg1NmE5OSIsImV4cCI6MTc5NzM1NzQyNH0.ZhxhpFLvHAswtcq_VZET1tdm47RT6OEhHN9zt6eZivKyENKFgtyEcDXSpK0LcITfA26qMIs8Pzu3_7eDu-HNLA", "password": "new-password", "revokeSessions": true}' \
https://cumulonimbus.link/api/password-reset
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/password-reset', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    token:
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiUEFTU1dPUkRfUkVTRVQiLCJpYXQiOjE3OTcyNzEwMjQsImlzcyI6Imh0dHA6Ly9sb2NhbGhvc3Q6NTE3MyIsImp0aSI6ImZmYzJkNGJiLWU0YzMtNDFmOC1hNThkLWViNzM0MjMyZjZjMSIsInN1YiI6IjViMWI3ODA1LTM0NWUtNDJhOS05MTk1LWU1ZjI3MDg1NmE5OSIsImV4cCI6MTc5NzM1NzQyNH0.ZhxhpFLvHAswtcq_VZET1tdm47RT6OEhHN9zt6eZivKyENKFgtyEcDXSpK0LcITfA26qMIs8Pzu3_7eDu-HNLA',
    password: 'new-password',
    revokeSessions: true,
  }),
});
```

:::

**Responses**

- 200 OK
  - [PasswordReset](/reference/successes#passwordreset)
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)
  - [InvalidVerificationToken](/reference/errors#invalidverificationtoken)

## POST /account-lockdown

Locks down the account associated with the provided lockdown token. This invalidates all of the account's sessions and removes the account's password, requiring a password reset before the account can be logged into again.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_LOCKDOWN(12)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is `3` request(s) per `24` hour(s) per IP address, with a burst limit of `1` request per `1` minute(s). Requests that are responded to with error code(s) `500 Internal Server Error` are not counted towards this ratelimit.
:::

**Parameters**

| Name    | Type   | Location | Required | Description                                   |
| ------- | ------ | -------- | -------- | --------------------------------------------- |
| `token` | string | body     | Yes      | The account lockdown token received via email |

**Example Requests**

::: code-group

```sh [cURL]
curl -X POST \
-H "Content-Type: application/json" \
-d '{"token": "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiUEFTU1dPUkRfUkVTRVQiLCJpYXQiOjE3OTcyNzEwMjQsImlzcyI6Imh0dHA6Ly9sb2NhbGhvc3Q6NTE3MyIsImp0aSI6ImZmYzJkNGJiLWU0YzMtNDFmOC1hNThkLWViNzM0MjMyZjZjMSIsInN1YiI6IjViMWI3ODA1LTM0NWUtNDJhOS05MTk1LWU1ZjI3MDg1NmE5OSIsImV4cCI6MTc5NzM1NzQyNH0.ZhxhpFLvHAswtcq_VZET1tdm47RT6OEhHN9zt6eZivKyENKFgtyEcDXSpK0LcITfA26qMIs8Pzu3_7eDu-HNLA"}' \
https://cumulonimbus.link/api/account-lockdown
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/account-lockdown', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    token:
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiUEFTU1dPUkRfUkVTRVQiLCJpYXQiOjE3OTcyNzEwMjQsImlzcyI6Imh0dHA6Ly9sb2NhbGhvc3Q6NTE3MyIsImp0aSI6ImZmYzJkNGJiLWU0YzMtNDFmOC1hNThkLWViNzM0MjMyZjZjMSIsInN1YiI6IjViMWI3ODA1LTM0NWUtNDJhOS05MTk1LWU1ZjI3MDg1NmE5OSIsImV4cCI6MTc5NzM1NzQyNH0.ZhxhpFLvHAswtcq_VZET1tdm47RT6OEhHN9zt6eZivKyENKFgtyEcDXSpK0LcITfA26qMIs8Pzu3_7eDu-HNLA',
  }),
});
```

:::

**Responses**

- 200 OK
  - [AccountLockdown](/reference/successes#accountlockdown)
- 403 Forbidden
  - [Banned](/reference/errors#banned)
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)
  - [InvalidVerificationToken](/reference/errors#invalidverificationtoken)

## POST /account-rollback

Rolls back the account change associated with the provided rollback token, such as a username or email change, a second factor enrollment or removal, or a backup codes regeneration. Optionally, the account can also be locked down after the rollback.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_ROLLBACK(11)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is `3` request(s) per `24` hour(s) per IP address, with a burst limit of `1` request per `1` minute(s). Requests that are responded to with error code(s) `500 Internal Server Error` are not counted towards this ratelimit.
:::

**Parameters**

| Name           | Type    | Location | Required | Description                                                                              |
| -------------- | ------- | -------- | -------- | ---------------------------------------------------------------------------------------- |
| `token`        | string  | body     | Yes      | The account rollback token received via email                                            |
| `alsoLockdown` | boolean | body     | No       | Whether to also lock down the account after rolling back the change. Defaults to `false` |

**Example Requests**

::: code-group

```sh [cURL]
curl -X POST \
-H "Content-Type: application/json" \
-d '{"token": "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiUEFTU1dPUkRfUkVTRVQiLCJpYXQiOjE3OTcyNzEwMjQsImlzcyI6Imh0dHA6Ly9sb2NhbGhvc3Q6NTE3MyIsImp0aSI6ImZmYzJkNGJiLWU0YzMtNDFmOC1hNThkLWViNzM0MjMyZjZjMSIsInN1YiI6IjViMWI3ODA1LTM0NWUtNDJhOS05MTk1LWU1ZjI3MDg1NmE5OSIsImV4cCI6MTc5NzM1NzQyNH0.ZhxhpFLvHAswtcq_VZET1tdm47RT6OEhHN9zt6eZivKyENKFgtyEcDXSpK0LcITfA26qMIs8Pzu3_7eDu-HNLA", "alsoLockdown": true}' \
https://cumulonimbus.link/api/account-rollback
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/account-rollback', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    token:
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiUEFTU1dPUkRfUkVTRVQiLCJpYXQiOjE3OTcyNzEwMjQsImlzcyI6Imh0dHA6Ly9sb2NhbGhvc3Q6NTE3MyIsImp0aSI6ImZmYzJkNGJiLWU0YzMtNDFmOC1hNThkLWViNzM0MjMyZjZjMSIsInN1YiI6IjViMWI3ODA1LTM0NWUtNDJhOS05MTk1LWU1ZjI3MDg1NmE5OSIsImV4cCI6MTc5NzM1NzQyNH0.ZhxhpFLvHAswtcq_VZET1tdm47RT6OEhHN9zt6eZivKyENKFgtyEcDXSpK0LcITfA26qMIs8Pzu3_7eDu-HNLA',
    alsoLockdown: true,
  }),
});
```

:::

**Responses**

- 200 OK
  - [AccountRollback](/reference/successes#accountrollback)
- 403 Forbidden
  - [Banned](/reference/errors#banned)
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)
  - [InvalidVerificationToken](/reference/errors#invalidverificationtoken)
