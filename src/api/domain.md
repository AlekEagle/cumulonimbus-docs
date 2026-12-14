# Domain Endpoints

## GET /domains

List all available domains.

**Parameters**

| Name     | Type   | Location | Required | Description                                                                                                          |
| -------- | ------ | -------- | -------- | -------------------------------------------------------------------------------------------------------------------- |
| `limit`  | string | query    | No       | Maximum number of domains to return. The max and default is 50. (if you need a non-paginated list, set this to `-1`) |
| `offset` | string | query    | No       | Offset into the list of returned domains. (Ignored when `limit` is `-1`)                                             |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/domains
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/domains', {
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
  - [List](/reference/structures#list)<[Domain](/reference/structures#domain)>

## GET /domains/:id

Get a domain by its ID.

**Parameters**

| Name | Type   | Location | Required | Description |
| ---- | ------ | -------- | -------- | ----------- |
| `id` | string | path     | Yes      | Domain ID   |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/domains/cumulonimbus.link
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/domains/cumulonimbus.link', {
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
  - [Domain](/reference/structures#domain)
- 404 Not Found
  - [InvalidDomain](/reference/errors#invaliddomain)

## POST /domains

Create a new domain.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_DOMAINS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name         | Type    | Location | Required | Description                       |
| ------------ | ------- | -------- | -------- | --------------------------------- |
| `id`         | string  | body     | Yes      | Domain Name (example.com)         |
| `subdomains` | boolean | body     | No       | Allow subdomains (default: false) |

**Example Requests**

::: code-group

```sh [cURL]
curl -X POST \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '{"id": "example.com", "subdomains": true}' \
https://cumulonimbus.link/api/domains
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/domains', {
  method: 'POST',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ id: 'example.com', subdomains: true }),
});
```

:::

**Responses**

- 201 Created
  - [Domain](/reference/structures#domain)
- 409 Conflict
  - [DomainExists](/reference/errors#domainexists)

## PUT /domains/:id/subdomains

Allow subdomains on a domain.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_DOMAINS`](/reference/#session-scopes) scope.
:::
**Parameters**

| Name | Type   | Location | Required | Description               |
| ---- | ------ | -------- | -------- | ------------------------- |
| `id` | string | path     | Yes      | Domain Name (example.com) |

**Example Requests**

::: code-group

```sh [cURL]
curl -X PUT \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/domains/example.com/subdomains
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/domains/example.com/subdomains', {
  method: 'PUT',
  headers: {
    Authorization:
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
  },
});
```

:::

**Responses**

- 200 OK
  - [Domain](/reference/structures#domain)
- 404 Not Found
  - [InvalidDomain](/reference/errors#invaliddomain)

## DELETE /domains/:id/subdomains

Disallow subdomains on a domain.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_DOMAINS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name | Type   | Location | Required | Description               |
| ---- | ------ | -------- | -------- | ------------------------- |
| `id` | string | path     | Yes      | Domain Name (example.com) |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/domains/example.com/subdomains
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/domains/example.com/subdomains', {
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
  - [Domain](/reference/structures#domain)
- 404 Not Found
  - [InvalidDomain](/reference/errors#invaliddomain)

## DELETE /domains/:id

Delete a domain. All users using this domain will have their domains reset to the default domain.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_DOMAINS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name | Type   | Location | Required | Description               |
| ---- | ------ | -------- | -------- | ------------------------- |
| `id` | string | path     | Yes      | Domain Name (example.com) |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
https://cumulonimbus.link/api/domains/example.com
```

```js [JS Fetch]
fetch('https://cumulonimbus.link/api/domains/example.com', {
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
  - [DeleteDomain](/reference/successes#deletedomain)
- 404 Not Found
  - [InvalidDomain](/reference/errors#invaliddomain)

## DELETE /domains

Delete multiple domains. All users using these domains will have their domains reset to the default domain.

::: warning Non-Public Endpoint
This endpoint is not public and requires authentication of a user with `staff` permissions.
:::

::: warning Scoped Session
Requests to this endpoint using a scoped session require the session to have the [`STAFF_MODIFY_DOMAINS`](/reference/#session-scopes) scope.
:::

**Parameters**

| Name  | Type     | Location | Required | Description           |
| ----- | -------- | -------- | -------- | --------------------- |
| `ids` | string[] | body     | Yes      | Domains to be deleted |

**Example Requests**

::: code-group

```sh [cURL]
curl -X DELETE \
-H "Authorization: eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A" \
-H "Content-Type: application/json" \
-d '["example.com", "example.org"]' \
https://cumulonimbus.link/api/domains
```

```js [JS Fetch]
fetch('https://alekaegle.me/api/domains', {
  method: 'DELETE',
  headers: {
    'Authorization':
      'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImlWWllzcEdGeF8wNHRNNWh0aEcxS3dtal9hTXotRG1QMlpoX1BYY0pYcW8ifQ.eyJwdXJwb3NlIjoiU0VTU0lPTiIsImlhdCI6MTc5NzI3MDc3NiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo1MTczIiwic3ViIjoiNWIxYjc4MDUtMzQ1ZS00MmE5LTkxOTUtZTVmMjcwODU2YTk5IiwianRpIjoiOTRmNzJjN2MtYTA1OS00YjhiLWFkZGMtYzA4MDYzNjQyNDRmIiwiZXhwIjoyMTEyODQ2Nzc2fQ.SbTY17ow7eLiSYraRKGasrbiV-w8GHY1mpF-wpWSJNb9Fw-FPouTYxmyzHuu5VLyNUDtELFkm8ea0ObDyBGD8A',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(['example.com', 'example.org']),
});
```

:::

**Responses**

- 200 OK
  - [DeleteDomains](/reference/successes#deletedomains)
- 404 Not Found
  - [InvalidDomain](/reference/errors#invaliddomain) (Returned when none of the provided domains exist)
