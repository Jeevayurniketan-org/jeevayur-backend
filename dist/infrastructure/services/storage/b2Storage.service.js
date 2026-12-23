import { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand, ListObjectVersionsCommand, } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { env } from '../../../config/environment.config.js';
import { Logger } from '../../../shared/logging/Logger.js';
export class B2StorageService {
    client;
    bucketName;
    constructor() {
        this.bucketName = env.b2BucketName || 'jeevayurniketan-media';
        this.client = new S3Client({
            endpoint: env.b2Endpoint || 'https://s3.eu-central-003.backblazeb2.com',
            region: env.b2Region || 'eu-central-003',
            forcePathStyle: true,
            credentials: {
                accessKeyId: env.b2KeyId || '',
                secretAccessKey: env.b2ApplicationKey || '',
            },
        });
    }
    async uploadFile(buffer, key, contentType = 'image/jpeg') {
        const command = new PutObjectCommand({
            Bucket: this.bucketName,
            Key: key,
            Body: buffer,
            ContentType: contentType,
        });
        await this.client.send(command);
        Logger.info(`[B2StorageService] Uploaded file to B2: ${key}`);
        return key;
    }
    async deleteFile(key) {
        try {
            let deletedAny = false;
            try {
                const versionsRes = await this.client.send(new ListObjectVersionsCommand({
                    Bucket: this.bucketName,
                    Prefix: key,
                }));
                if (versionsRes.Versions) {
                    for (const v of versionsRes.Versions) {
                        if (v.Key === key && v.VersionId) {
                            await this.client.send(new DeleteObjectCommand({
                                Bucket: this.bucketName,
                                Key: key,
                                VersionId: v.VersionId,
                            }));
                            deletedAny = true;
                        }
                    }
                }
                if (versionsRes.DeleteMarkers) {
                    for (const d of versionsRes.DeleteMarkers) {
                        if (d.Key === key && d.VersionId) {
                            await this.client.send(new DeleteObjectCommand({
                                Bucket: this.bucketName,
                                Key: key,
                                VersionId: d.VersionId,
                            }));
                            deletedAny = true;
                        }
                    }
                }
            }
            catch {
            }
            if (!deletedAny) {
                const directDel = await this.client.send(new DeleteObjectCommand({
                    Bucket: this.bucketName,
                    Key: key,
                }));
                if (directDel.VersionId) {
                    await this.client.send(new DeleteObjectCommand({
                        Bucket: this.bucketName,
                        Key: key,
                        VersionId: directDel.VersionId,
                    }));
                }
            }
            Logger.info(`[B2StorageService] Successfully deleted file from B2: ${key}`);
        }
        catch (error) {
            Logger.error(`[B2StorageService] Failed to delete file from B2 (${key}):`, error);
        }
    }
    async getFile(key) {
        const command = new GetObjectCommand({
            Bucket: this.bucketName,
            Key: key,
        });
        const response = await this.client.send(command);
        return {
            stream: response.Body,
            contentType: response.ContentType || 'image/jpeg',
            contentLength: response.ContentLength,
        };
    }
    async getPresignedUrl(key, expiresIn = 86400) {
        const command = new GetObjectCommand({
            Bucket: this.bucketName,
            Key: key,
        });
        return getSignedUrl(this.client, command, { expiresIn });
    }
}
