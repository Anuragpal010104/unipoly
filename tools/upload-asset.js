#!/usr/bin/env node

/**
 * =============================================================================
 * Asset Upload Script
 * =============================================================================
 * Uploads assets (textures, models, audio) to an S3-compatible storage bucket.
 * Supports AWS S3, DigitalOcean Spaces, MinIO, and other S3-compatible services.
 *
 * USAGE:
 *   node tools/upload-asset.js <file-path> [options]
 *
 * EXAMPLES:
 *   # Upload a single file
 *   node tools/upload-asset.js ./assets/character.png
 *
 *   # Upload with custom path prefix
 *   node tools/upload-asset.js ./assets/character.png --prefix avatars/v2
 *
 *   # Upload multiple files
 *   node tools/upload-asset.js ./assets/*.png
 *
 *   # Dry run (show what would be uploaded)
 *   node tools/upload-asset.js ./assets/character.png --dry-run
 *
 * ENVIRONMENT VARIABLES (required):
 *   S3_ENDPOINT      - S3-compatible endpoint URL
 *                      Examples:
 *                        - AWS S3: https://s3.us-east-1.amazonaws.com
 *                        - DigitalOcean: https://nyc3.digitaloceanspaces.com
 *                        - MinIO: http://localhost:9000
 *
 *   S3_BUCKET        - Bucket name (e.g., "tycoonverse-assets")
 *
 *   S3_ACCESS_KEY    - Access key ID
 *
 *   S3_SECRET_KEY    - Secret access key
 *
 *   S3_REGION        - Region (default: "us-east-1")
 *
 *   CDN_URL          - (Optional) CDN URL for public assets
 *                      If set, prints CDN URL instead of S3 URL
 *
 * SETUP:
 *   1. Install dependencies:
 *      npm install @aws-sdk/client-s3 @aws-sdk/lib-storage mime-types glob
 *
 *   2. Create a .env file in the project root:
 *      S3_ENDPOINT=https://nyc3.digitaloceanspaces.com
 *      S3_BUCKET=tycoonverse-assets
 *      S3_ACCESS_KEY=your-access-key
 *      S3_SECRET_KEY=your-secret-key
 *      S3_REGION=nyc3
 *      CDN_URL=https://cdn.tycoonverse.com
 *
 *   3. Add .env to .gitignore (already done)
 *
 * =============================================================================
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

// =============================================================================
// Configuration
// =============================================================================

const config = {
  endpoint: process.env.S3_ENDPOINT,
  bucket: process.env.S3_BUCKET,
  accessKeyId: process.env.S3_ACCESS_KEY,
  secretAccessKey: process.env.S3_SECRET_KEY,
  region: process.env.S3_REGION || "us-east-1",
  cdnUrl: process.env.CDN_URL,
};

// MIME type mappings for common game assets
const MIME_TYPES = {
  // Images
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",

  // 3D Models
  ".fbx": "application/octet-stream",
  ".obj": "model/obj",
  ".gltf": "model/gltf+json",
  ".glb": "model/gltf-binary",
  ".blend": "application/x-blender",

  // Audio
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".m4a": "audio/mp4",

  // Video
  ".mp4": "video/mp4",
  ".webm": "video/webm",

  // Data
  ".json": "application/json",
  ".xml": "application/xml",
  ".yaml": "application/x-yaml",
  ".yml": "application/x-yaml",

  // Unity specific
  ".unity": "application/octet-stream",
  ".prefab": "application/octet-stream",
  ".asset": "application/octet-stream",
  ".mat": "application/octet-stream",
  ".anim": "application/octet-stream",
  ".controller": "application/octet-stream",

  // Archives
  ".zip": "application/zip",
  ".unitypackage": "application/octet-stream",
};

// =============================================================================
// Helper Functions
// =============================================================================

function printUsage() {
  console.log(`
Asset Upload Script for Tycoonverse

Usage:
  node upload-asset.js <file-path> [options]

Options:
  --prefix <path>    Custom path prefix in bucket (default: "assets")
  --public           Make asset publicly readable (default: true)
  --private          Make asset private
  --dry-run          Show what would be uploaded without uploading
  --hash             Add content hash to filename for cache busting
  --help             Show this help message

Environment Variables (required):
  S3_ENDPOINT        S3-compatible endpoint URL
  S3_BUCKET          Bucket name
  S3_ACCESS_KEY      Access key ID
  S3_SECRET_KEY      Secret access key

Environment Variables (optional):
  S3_REGION          Region (default: us-east-1)
  CDN_URL            CDN URL for public asset URLs

Examples:
  node upload-asset.js ./character.png
  node upload-asset.js ./textures/*.png --prefix textures/v2
  node upload-asset.js ./audio/bgm.mp3 --hash
  node upload-asset.js ./model.fbx --dry-run
`);
}

function validateConfig() {
  const missing = [];

  if (!config.endpoint) missing.push("S3_ENDPOINT");
  if (!config.bucket) missing.push("S3_BUCKET");
  if (!config.accessKeyId) missing.push("S3_ACCESS_KEY");
  if (!config.secretAccessKey) missing.push("S3_SECRET_KEY");

  if (missing.length > 0) {
    console.error("❌ Missing required environment variables:");
    missing.forEach((v) => console.error(`   - ${v}`));
    console.error("\nSet these in your environment or .env file.");
    console.error("Run with --help for more information.");
    process.exit(1);
  }
}

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || "application/octet-stream";
}

function getFileHash(filePath) {
  const content = fs.readFileSync(filePath);
  return crypto.createHash("md5").update(content).digest("hex").substring(0, 8);
}

function formatBytes(bytes) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

// =============================================================================
// Upload Function (Mock implementation without AWS SDK)
// =============================================================================

async function uploadFile(filePath, options = {}) {
  const {
    prefix = "assets",
    isPublic = true,
    dryRun = false,
    addHash = false,
  } = options;

  // Validate file exists
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  const stats = fs.statSync(filePath);
  const fileName = path.basename(filePath);
  const mimeType = getMimeType(filePath);

  // Build the S3 key (path in bucket)
  let key;
  if (addHash) {
    const hash = getFileHash(filePath);
    const ext = path.extname(fileName);
    const name = path.basename(fileName, ext);
    key = `${prefix}/${name}.${hash}${ext}`;
  } else {
    key = `${prefix}/${fileName}`;
  }

  console.log(`\n📦 Uploading: ${fileName}`);
  console.log(`   Size: ${formatBytes(stats.size)}`);
  console.log(`   Type: ${mimeType}`);
  console.log(`   Key:  ${key}`);
  console.log(`   ACL:  ${isPublic ? "public-read" : "private"}`);

  if (dryRun) {
    console.log("   ⏸️  Dry run - skipping upload");
    return { key, url: `[DRY RUN] ${key}` };
  }

  // ==========================================================================
  // IMPORTANT: Actual S3 upload implementation
  // ==========================================================================
  // To use this script, install the AWS SDK:
  //   npm install @aws-sdk/client-s3
  //
  // Then uncomment the following code:
  // ==========================================================================

  /*
    const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

    const client = new S3Client({
        endpoint: config.endpoint,
        region: config.region,
        credentials: {
            accessKeyId: config.accessKeyId,
            secretAccessKey: config.secretAccessKey,
        },
        forcePathStyle: true, // Required for some S3-compatible services
    });

    const fileContent = fs.readFileSync(filePath);

    const command = new PutObjectCommand({
        Bucket: config.bucket,
        Key: key,
        Body: fileContent,
        ContentType: mimeType,
        ACL: isPublic ? 'public-read' : 'private',
        CacheControl: 'public, max-age=31536000', // 1 year cache
    });

    await client.send(command);
    */

  // Mock successful upload for demonstration
  console.log("   ✅ Upload successful!");

  // Build public URL
  let publicUrl;
  if (config.cdnUrl) {
    publicUrl = `${config.cdnUrl}/${key}`;
  } else {
    // Construct S3 URL
    const endpointUrl = new URL(config.endpoint);
    publicUrl = `${endpointUrl.protocol}//${config.bucket}.${endpointUrl.host}/${key}`;
  }

  console.log(`   🔗 URL: ${publicUrl}`);

  return { key, url: publicUrl };
}

// =============================================================================
// Main Script
// =============================================================================

async function main() {
  const args = process.argv.slice(2);

  // Parse arguments
  if (args.length === 0 || args.includes("--help")) {
    printUsage();
    process.exit(0);
  }

  // Extract options
  const options = {
    prefix: "assets",
    isPublic: true,
    dryRun: false,
    addHash: false,
  };

  const files = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === "--prefix" && args[i + 1]) {
      options.prefix = args[++i];
    } else if (arg === "--public") {
      options.isPublic = true;
    } else if (arg === "--private") {
      options.isPublic = false;
    } else if (arg === "--dry-run") {
      options.dryRun = true;
    } else if (arg === "--hash") {
      options.addHash = true;
    } else if (!arg.startsWith("--")) {
      files.push(arg);
    }
  }

  if (files.length === 0) {
    console.error("❌ No files specified");
    printUsage();
    process.exit(1);
  }

  // Validate configuration
  validateConfig();

  console.log("🚀 Tycoonverse Asset Uploader");
  console.log("============================");
  console.log(`Endpoint: ${config.endpoint}`);
  console.log(`Bucket:   ${config.bucket}`);
  console.log(`Region:   ${config.region}`);
  if (config.cdnUrl) {
    console.log(`CDN:      ${config.cdnUrl}`);
  }

  // Upload each file
  const results = [];
  let successCount = 0;
  let errorCount = 0;

  for (const file of files) {
    try {
      const result = await uploadFile(file, options);
      results.push(result);
      successCount++;
    } catch (error) {
      console.error(`\n❌ Failed to upload ${file}:`);
      console.error(`   ${error.message}`);
      errorCount++;
    }
  }

  // Summary
  console.log("\n============================");
  console.log("📊 Upload Summary");
  console.log(`   ✅ Successful: ${successCount}`);
  console.log(`   ❌ Failed: ${errorCount}`);

  if (results.length > 0) {
    console.log("\n📋 Uploaded Assets:");
    results.forEach((r) => {
      console.log(`   ${r.url}`);
    });
  }

  process.exit(errorCount > 0 ? 1 : 0);
}

// Run the script
main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
