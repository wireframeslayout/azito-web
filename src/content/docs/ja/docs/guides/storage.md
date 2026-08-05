---
title: ファイルストレージ
description: S3 互換ストレージ（MinIO など）によるファイルアップロード・共有の設定。
---

AZITO は S3 互換オブジェクトストレージを使ったファイルストレージ機能を備えています。プロジェクトごとにファイルをアップロード・共有でき、ドラッグ&ドロップにも対応します。

:::note
ファイルストレージは**デフォルトでは有効になっていません**。利用するには S3 互換のストレージ（MinIO、Amazon S3、Cloudflare R2 など）を用意し、設定画面で接続情報を登録する必要があります。
:::

## ローカルで MinIO を起動する

手元のマシンで完結させたい場合は、MinIO（S3 互換のセルフホスト型ストレージ）をローカルで起動して指定できます。プロジェクトルートに `docker-compose.yml` が同梱されています。

```bash
docker compose up -d
```

起動後、Web コンソール（`http://localhost:9001`）で動作を確認できます。

## AZITO での設定

**Settings → Storage** から接続情報を登録します。

| 項目 | 例（ローカル MinIO） | 説明 |
| --- | --- | --- |
| Endpoint URL | `http://localhost:9000` | S3 API エンドポイント |
| Access Key / Secret Key | — | ストレージの資格情報 |
| Bucket Name | `azito-files` | 保存先バケット（存在しなければ自動作成） |
| Region | `us-east-1` | MinIO ではデフォルト値で可 |
| Max File Size | `50` MB | アップロード上限 |
| Use SSL | ローカルではオフ | 外部の S3 / R2 ではオン |

保存すると、サイドバーの「ストレージ」ビューからアップロード・共有・ダウンロードができるようになります。
