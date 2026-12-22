# Reference

Here you can find everything that might be useful to keep in close reach whenever you are working with the Cumulonimbus API.

## Base URLs

The base URL for API endpoints:

::: warning Migration
The old base URL `https://alekeagle.me/api` is being deprecated and replaced with the new base URL `https://cumulonimbus.link/api`. The old URL will continue to work to allow for a smooth transition period.
:::

```txt
https://cumulonimbus.link/api
```

The base URL for fetching thumbnails:

```txt
https://previews.cumulonimbus.link
```

The base URL for fetching user-generated content:

```txt
https://cdn.cumulonimbus.link
```

## Kill Switches

The Cumulonimbus API has a number of kill switches that can be toggled on and off by users with staff permissions. These switches can be used to disable certain features of the API in the event of an emergency or to prevent abuse. Kill switches do not affect users with staff permissions. These kill switches are not intended to be used as a solution to long-term problems, but rather as a temporary measure to prevent abuse or to mitigate the impact of an emergency.

- `GLOBAL(0)` - Disables **ALL** API endpoints. This is the most severe kill switch and prevents all API requests from being processed. This switch should only be used in the most severe of emergencies.
- `FILE_CREATE(1)` - Disables the ability to upload files.
- `FILE_MODIFY(2)` - Disables the ability to modify files.
- `FILE_DELETE(3)` - Disables the ability to delete files.
- `ACCOUNT_CREATE(4)` - Disables the creation of new accounts.
- `ACCOUNT_MODIFY(5)` - Disables the ability to modify existing accounts.
- `ACCOUNT_DELETE(6)` - Disables the ability to delete accounts.
- `ACCOUNT_EMAIL_VERIFY(7)` - Disables the ability to request email verification emails. (This does not affect system emails that are not related to email verification, e.g. account ban notifications.)
- `ACCOUNT_LOGIN(8)` - Disables the ability to log in.
- `ACCOUNT_REQUEST_PASSWORD_RESET(9)` - Disables the ability to request password reset emails. Doesn't affect users who already have valid password reset tokens.
- `ACCOUNT_PERFORM_PASSWORD_RESET(10)` - Disables the ability to perform password resets.
- `ACCOUNT_ROLLBACK(11)` - Disables the ability to roll back account changes using a rollback token.
- `ACCOUNT_LOCKDOWN(12)` - Disables the ability to lock down accounts using a lockdown token.

For more information on kill switches, see the [Kill Switch Endpoints](/api/killswitches) documentation. Specific endpoints will also have information on how kill switches affect them.

## Second Factor Authentication

The Cumulonimbus API supports two-factor authentication (2FA) using the following methods:

- Time-based One-Time Password (TOTP)
- WebAuthn (FIDO2)
- Backup Codes

::: danger SMS and Email OTPs
SMS and email based second factors are not, and will never be officially supported by the Cumulonimbus development team. The reasoning for this is that SMS based OTPs are vulnerable to SIM card hijacking and email based OTPs are only as secure as your email provider and your account with them. This decision is final and to maintain security of the platform.
:::

## Identity Reverification

::: danger Scoped Sessions
This authentication flow does NOT apply to scoped sessions. Scoped sessions skip Identity Reverification entirely and will not be challenged for it.

Be extra careful when giving scoped sessions scopes such as `ALL`, `ACCOUNT_WRITE`, or any other high-privilege scopes, as they will bypass Identity Reverification and could potentially be used to perform sensitive actions without additional authentication.
:::

Some endpoints require the user to reverify their identity, depending on your account's security settings, it may be a multi-step process. The following steps are taken to reverify the user's identity:

1. The user makes a request to an endpoint that requires reverification (e.g. `POST /login`) with the required parameters, as well as their password in the body. Your request should look something like this:

```json
{
  // Parameters required for the endpoint
  "username": "username",
  "password": "your-password",
  "rememberMe": true
}
```

2. If you:
   1. Do not have a second factor enabled, your request will complete successfully, and you will not need to take any further action.
   2. Do have a second factor enabled, you will receive a 401 [`SecondFactorChallengeRequired`](/reference/errors#secondfactorchallengerequired) with all of the required data to complete the challenge. It might look something like this:

   ```json
   {
     "code": "SECOND_FACTOR_CHALLENGE_REQUIRED_ERROR",
     "message": "Second Factor Challenge Required",
     "token": "eyJhbG...",
     "exp": "2024-06-01T00:00:00Z",
     "types": ["totp", "webauthn", "backup"],
     "challenge": {
       "challenge": "random-challenge-string",
       "rpId": "cumulonimbus.link",
       "allowCredentials": [
         {
           "type": "public-key",
           "id": "base64url-encoded-credential-id"
         }
       ],
       "userVerification": "preferred"
     }
   }
   ```

3. The user makes a second request to the same endpoint, with the required parameters, as well as a `2fa` object in the body containing the required data to complete the challenge, your password is not required in this request. Using `POST /login` as an example, the body would look like this:

```json
{
  // Parameters required for the endpoint
  "username": "username",
  // Note: Including your password will result in another second factor challenge being issued, and will NOT complete the request.
  "rememberMe": true,
  // The 2fa object contains the required data to complete the challenge.
  "2fa": {
    "token": "eyJhbG...",
    "type": "totp",
    "code": "123456", // Present when responding with types 'totp' or 'backup'
    "response": {
      // WebAuthn response data. (Present when responding with 'webauthn' type)
    }
  }
}
```

4. Assuming the response to the second factor challenge is valid and the response token has not expired, your request will complete successfully.

## Session Scopes

The Cumulonimbus API allows for the creation of sessions with specific scopes. These sessions are special in that they do not require the user to reverify their credentials or second factor(s) when making requests to the API. Instead, the session is used to determine the user's permissions and access level. Sessions with scopes are useful for creating long-lived sessions that have specific permissions, such as for automated tasks or administrative purposes. Making a request an endpoint that requires a scope that the session does not have will result in a [InsufficientPermissions](/reference/errors#insufficientpermissions) error.

| Scope Name                    | Bitmask   | Description                                                                                                                                                                                                                          |
| ----------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ALL`                         | `1`       | Grants access to all endpoints. This scope should be used with caution, as it effectively grants full access to the API without the need to reverify the user's credentials or second factor(s).                                     |
| `UPLOAD_FILE`                 | `2`       | Grants access to the [file upload endpoint](/api/file#post-upload).                                                                                                                                                                  |
| `ACCOUNT_READ`                | `4`       | Grants access to read account information. This does not include the ability to view other sessions or view second factor information.                                                                                               |
| `ACCOUNT_MODIFY`              | `8`       | Grants access to modify account information. This does not include the ability to modify other sessions or second factor information.                                                                                                |
| `SECOND_FACTOR_READ`          | `16`      | Grants access to read second factor information. There is no scope for modifying second factors with a scoped session.                                                                                                               |
| `SESSION_READ`                | `32`      | Grants access to read session information.                                                                                                                                                                                           |
| `SESSION_MODIFY`              | `64`      | Grants access to modify session information. Includes the ability to revoke sessions.                                                                                                                                                |
| `FILE_READ`                   | `128`     | Grants access to read information about files uploaded by the user.                                                                                                                                                                  |
| `FILE_MODIFY`                 | `256`     | Grants access to modify files uploaded by the user. Includes the ability to delete files.                                                                                                                                            |
| `STAFF_READ_ACCOUNTS`         | `512`     | Grants access to read account information for all users. This does not include the ability to view other sessions or view second factor information. This scope and all following scopes require the user to have staff permissions. |
| `STAFF_MODIFY_ACCOUNTS`       | `1024`    | Grants access to modify account information for all users. This does not include the ability to modify other sessions or second factor information.                                                                                  |
| `STAFF_READ_SECOND_FACTORS`   | `2048`    | Grants access to read second factor information for all users.                                                                                                                                                                       |
| `STAFF_MODIFY_SECOND_FACTORS` | `4096`    | Grants access to modify second factor information for all users.                                                                                                                                                                     |
| `STAFF_READ_SESSIONS`         | `8192`    | Grants access to read session information for all users.                                                                                                                                                                             |
| `STAFF_MODIFY_SESSIONS`       | `16384`   | Grants access to modify session information for all users.                                                                                                                                                                           |
| `STAFF_READ_FILES`            | `32768`   | Grants access to read information about files uploaded by all users.                                                                                                                                                                 |
| `STAFF_MODIFY_FILES`          | `65536`   | Grants access to modify files uploaded by all users. Includes the ability to delete files.                                                                                                                                           |
| `STAFF_MODIFY_DOMAINS`        | `131072`  | Grants access to modify domain information.                                                                                                                                                                                          |
| `STAFF_MODIFY_INSTRUCTIONS`   | `262144`  | Grants access to modify instruction information.                                                                                                                                                                                     |
| `STAFF_MODIFY_KILLSWITCHES`   | `524288`  | Grants access to modify kill switch information.                                                                                                                                                                                     |
| `STAFF_MODIFY_LOGLEVEL`       | `1048576` | Grants access to modify the log level of the server.                                                                                                                                                                                 |

## Email Preferences

Users can configure their email preferences to control which types of emails they receive from Cumulonimbus, they're stored on the user as a set of boolean flags indicating which types of emails the user wants to receive. By default they are all set to `true`.

| Preference               | Bitmask | Description                                                                                                                                   |
| ------------------------ | ------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEW_LOGIN`              | `1`     | Receives an email when a new login is detected.                                                                                               |
| `NEW_SCOPED_SESSION`     | `2`     | Receives an email when a new scoped session is created.                                                                                       |
| `NEW_SECOND_FACTOR`      | `4`     | Receives an email when a new second factor is added.                                                                                          |
| `DELETED_SECOND_FACTOR`  | `8`     | Receives an email when a second factor is deleted.                                                                                            |
| `NEW_BACKUP_CODES`       | `16`    | Receives an email when new backup codes are generated.                                                                                        |
| `PASSWORD_RESET_REQUEST` | `32`    | Receives an email when a password reset is requested. Disabling this will disable password reset requests unless your account is in lockdown. |
| `USERNAME_CHANGED`       | `64`    | Receives an email when the username is changed.                                                                                               |
| `EMAIL_CHANGED`          | `128`   | Receives an email at the old email address when the email address is changed.                                                                 |
| `PASSWORD_CHANGED`       | `256`   | Receives an email when the password is changed.                                                                                               |

Having these emails enabled not only notifies you of important account activities, but also helps you quickly respond to any unauthorized changes or suspicious activities on your account via rollback/lockdown links that are included in the emails.

Some emails cannot be unsubscribed from and are always sent regardless of your email preferences, such as email verification emails, banned notices, account and files deletion emails, and the backup code used email. The backup code used email is sent whenever a backup code is used to complete a second factor challenge, whether that is during login or during [identity reverification](#identity-reverification).

## Log Levels

The Cumulonimbus API has a number of log levels that can be set by users with staff permissions. These log levels control the amount of information that is logged by the server. The available log levels are:

- `DEBUG` - Logs all information, including debug messages. This log level is intended for use in development environments.
- `INFO` - Logs general information about the server and its operation. This is the default log level.
- `WARN` - Logs warnings about potential issues or errors that may occur.
- `ERROR` - Logs errors that occur during the operation of the server.
- `NONE` - Disables all logging. This really should never be used, but it is available for those who want to disable logging entirely.

## Your Intelligence

The number of IQ points you have at any given moment:

```ts
-Infinity;
```
