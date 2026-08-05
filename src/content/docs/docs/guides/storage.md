---
title: File storage
description: Configuring S3-compatible storage (MinIO etc.) for file upload and sharing.
---

AZITO includes file storage backed by S3-compatible object storage. Files can be uploaded and shared per project, with drag & drop support.

:::note
File storage is **not enabled by default**. To use it, provide an S3-compatible store (MinIO, Amazon S3, Cloudflare R2, …) and register the connection in settings.
:::

## Running MinIO locally

To keep everything on your machine, run MinIO (a self-hosted S3-compatible store) locally and point AZITO at it. A `docker-compose.yml` ships in the project root.

```bash
docker compose up -d
```

Once up, verify via the web console (`http://localhost:9001`).

## Configuring AZITO

Register the connection under **Settings → Storage**.

| Field | Example (local MinIO) | Notes |
| --- | --- | --- |
| Endpoint URL | `http://localhost:9000` | The S3 API endpoint |
| Access Key / Secret Key | — | Storage credentials |
| Bucket Name | `azito-files` | Auto-created if missing |
| Region | `us-east-1` | Default is fine for MinIO |
| Max File Size | `50` MB | Upload limit |
| Use SSL | off locally | On for external S3 / R2 |

Once saved, the "Storage" view in the sidebar supports upload, sharing, and download.
