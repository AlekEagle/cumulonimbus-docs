# Cumulonimbus Thumbnailer

The Cumulonimbus Thumbnailer is a microservice that generates thumbnails for supported asset types that are uploaded to Cumulonimbus. The base URL is located in [the reference documentation](/reference/).

## GET /:file

Retrieves the thumbnail for the specified file. The `:file` parameter should be replaced with the file identifier of the asset for which you want to generate a thumbnail (e.g. `abcdefghij.png`).

::: warning Ratelimit
This endpoint uses a ratelimit that is separate from the rest of the API. The ratelimit is different depending on what type of asset is being requested, as different asset types may have different processing requirements.
:::

**Parameters**

| Name   | Type   | Location | Required | Description                                   |
| ------ | ------ | -------- | -------- | --------------------------------------------- |
| `file` | string | path     | Yes      | The file's identifier (e.g. `abcdefghij.png`) |

**Example Requests**

::: code-group

```sh [cURL]
curl -X GET \
https://previews.cumulonimbus.link/abcdefghij.png
```

```js [JS Fetch]
fetch('https://previews.cumulonimbus.link/abcdefghij.png');
```

:::

**Responses**

Caching responses is frowned upon since deleting files also deletes their thumbnails. And unnecessary caching may lead to serving outdated thumbnails.

- 200 OK
  - The thumbnail was already previously generated and is being returned from cache.
- 201 Created
  - The thumbnail was successfully generated and is being returned.
- 404 Not Found
  - The specified file could not be found.
- 415 Unsupported Media Type
  - The specified file's type is not supported for thumbnail generation. (Caching this is strongly discouraged as the thumbnailer may be updated to later support this file type.)
- 429 Too Many Requests
  - The rate limit for this endpoint has been exceeded.
