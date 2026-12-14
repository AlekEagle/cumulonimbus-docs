# Let's Get Acquainted

To make the documentation easier to follow, the base URL will be omitted from endpoint paths. Base URLs can be found in the [Base URLs](/reference/#base-urls) section.

## Authentication

All endpoints require authentication unless otherwise specified. To authenticate, you must send an `Authorization` header with your request. The value of the header should be your API key.

:::tip
The following key is for demonstration purposes only, it does not work, but will be used throughout the documentation for examples.
:::

```txt
Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A
```

## Rate Limiting

Cumulonimbus API endpoints have ratelimits to prevent abuse. The default ratelimit is `100` request(s) per `1` minute(s), but this can vary depending on the endpoint. If you exceed the ratelimit, you will receive a [`RateLimited`](/reference/errors#ratelimited) error.

In addition to the default ratelimit, there is also a burst ratelimit. The burst ratelimit is `3` request(s) per `1` second(s). If you exceed the burst ratelimit, you will also receive a [`RateLimited`](/reference/errors#ratelimited) error.

Staff endpoints generally do not have a ratelimit that differs from the default.

### Rate Limit Headers

Cumulonimbus will send the following headers with every response:

| Header                | Description                                                                          |
| --------------------- | ------------------------------------------------------------------------------------ |
| `RateLimit-Limit`     | The maximum number of requests you can make per allotted time.                       |
| `RateLimit-Remaining` | The number of requests you have left for this allotted time.                         |
| `RateLimit-Reset`     | The time in seconds until the rate limit resets.                                     |
| `RateLimit-Skipped`   | Wether the request counted towards the ratelimit.                                    |
| `RateLimit-Reason`    | The reason for your request being ratelimited. Can either be `standard`, or `burst`. |
| `RateLimit-Bucket`    | The identifier for the rate limit bucket your request belongs to.                    |

## User IDs

User IDs are used throughout the API to uniquely identify users.

User IDs are UUIDs (Universally Unique Identifiers).

User IDs used to be the UNIX timestamp of when the user was created, but they have since been changed to UUIDs.

You used to be able to provide your ID interchangeably with the keyword `me`, but this is no longer the case. Requesting data with a user ID, regardless of whether it's your own or someone else's, will result in an [InsufficientPermissions](/reference/errors#insufficientpermissions) error.

## Kill Switches

Kill switches prevent the use of certain features of the API. For more information on kill switches, see [Kill Switches](/reference/#kill-switches) for a list of kill switches and their effects. Specific endpoints will also have information on how kill switches affect them. All endpoints are affected by the `GLOBAL(0)` kill switch and is omitted from specific endpoint documentation to avoid redundancy.

## Non-Public Endpoints

All non-public endpoints will return the [`EndpointRequiresSecondFactor`](/reference/errors#endpointrequiressecondfactor) error. This is to prevent users who are already staff without at least one second factor registered from accessing sensitive endpoints until they register a second factor.

## Common Responses

All endpoints can return the following common responses and thus won't be documented on the individual endpoint pages:

- 400 Bad Request
  - [MissingFields](/reference/errors#missingfields) (Returned when required body fields are missing, including a password or 2FA response for identity reverification)
  - [BodyTooLarge](/reference/errors#bodytoolarge) (Returned when the request body exceeds the allowed size, typically due to excessively large payloads but also seen when a password is longer than 72 bytes)
- 401 Unauthorized
  - [InvalidSession](/reference/errors#invalidsession) (Returned when the session is invalid or expired)
  - [EndpointRequiresSecondFactor](/reference/errors#endpointrequiressecondfactor) (Returned when the endpoint requires a second factor and the user hasn't registered one, regardless of whether the endpoint requires Identity Reverification)
- 403 Forbidden
  - [Banned](/reference/errors#banned) (Returned when the user is banned)
  - [InsufficientPermissions](/reference/errors#insufficientpermissions) (Returnable on endpoints where a non-staff user attempts to access a staff-only endpoint, a scoped session accesses an endpoint it doesn't have the required scope for, or a scoped session accesses an endpoint that is restricted to standard browser sessions)
- 429 Too Many Requests
  - [RateLimited](/reference/errors#ratelimited) (Returned when the user has exceeded the allowed number of requests in a given time period, headers will contain rate limit information)
- 500 Internal Server Error
  - [Internal](/reference/errors#internal) (Returned when an unexpected internal server error occurs)
- 503 Service Unavailable
  - [ServiceUnavailable](/reference/errors#serviceunavailable) (Staff accounts won't receive this error because they are exempt from kill switches)

Additionally, endpoints that require [Identity Reverification](/reference/#identity-reverification) can also return the following responses:

- 400 Bad Request
  - [InvalidSecondFactorMethod](/reference/errors#invalidsecondfactormethod) (Returned when the 2FA response is for a method the user hasn't registered or an unsupported type)
  - [InvalidSecondFactorResponse](/reference/errors#invalidsecondfactorresponse) (Returned when the provided second factor response is invalid)
  - [UserRequiresSecondFactor](/reference/errors#userrequiressecondfactor) (Returned when trying to send a 2FA response for a reverify identity flow when your user doesn't have a second factor registered)
- 401 Unauthorized
  - [SecondFactorChallengeRequired](/reference/errors#secondfactorchallengerequired) (Returned when a second factor challenge is required for the current request)
  - [InvalidPassword](/reference/errors#invalidpassword) (Returned when the provided password is incorrect)

## Your First Request

Making a request of any type to the API's base URL (`https://cumulonimbus.link/api/`) will return a JSON object with the following structure:

```json
{
  "hello": "world",
  "version": "5.0.0"
}
```

This is a simple way to check if the API is online and responding to requests and also works for the thumbnail API (`https://previews.cumulonimbus.link/`).
