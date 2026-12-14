# Account Recovery Endpoints

## POST /request-password-reset

Requests a password reset for the specified account.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_REQUEST_PASSWORD_RESET(6)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is `10` request(s) per `24` hour(s) per IP address, with a burst limit of `1` request per `1` minute(s). Requests that are responded to with error code(s) `500 Internal Server Error` are not counted towards this ratelimit.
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
- 404 Not Found
  - [InvalidUser](/reference/errors#invaliduser)

## PUT /password-reset

Resets the password for the specified account using the provided reset token.

::: warning Kill Switch Behavior
This endpoint is affected by the following [kill switches](/reference/#kill-switches):

- `ACCOUNT_PERFORM_PASSWORD_RESET(7)`

and will fail with the error [ServiceUnavailable](/reference/errors#serviceunavailable) if any of these kill switches are enabled.
:::

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. This ratelimit is `10` request(s) per `24` hour(s) per IP address, with a burst limit of `1` request per `1` minute(s). Requests that are responded to with error code(s) `500 Internal Server Error` are not counted towards this ratelimit.
:::

**Parameters**

| Name       | Type   | Location | Required | Description                                 |
| ---------- | ------ | -------- | -------- | ------------------------------------------- |
| `token`    | string | body     | Yes      | The password reset token received via email |
| `password` | string | body     | Yes      | The new password for the account            |

**Example Requests**

::: code-group

```sh [cURL]
curl -X PUT \
-H "Content-Type: application/json" \
-d '{"token": "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiUEFTU1dPUkRfUkVTRVQiLCJpYXQiOjE3OTcyNzEwMjQsImlzcyI6Imh0dHA6Ly9sb2NhbGhvc3Q6NTE3MyIsImp0aSI6ImZmYzJkNGJiLWU0YzMtNDFmOC1hNThkLWViNzM0MjMyZjZjMSIsInN1YiI6IjViMWI3ODA1LTM0NWUtNDJhOS05MTk1LWU1ZjI3MDg1NmE5OSIsImV4cCI6MTc5NzM1NzQyNH0.ZhxhpFLvHAswtcq_VZET1tdm47RT6OEhHN9zt6eZivKyENKFgtyEcDXSpK0LcITfA26qMIs8Pzu3_7eDu-HNLA", "password": "new-password"}' \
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
