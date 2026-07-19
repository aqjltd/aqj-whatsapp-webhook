# AQJ WhatsApp Webhook

This is a small server that receives WhatsApp messages (via Meta's Cloud API)
and logs them so they can later be pulled into your tracker.

## What it does
- Confirms to Meta that you own this URL (webhook verification)
- Receives incoming WhatsApp messages and attachments
- Shows the last 50 received messages at yourdomain/messages (for quick checking)

## How to deploy this for free (no coding needed)

### Step 1: Create a free GitHub account
Go to https://github.com/join and sign up (just an email + password).

### Step 2: Create a new repository
1. Once logged in, click the "+" icon top right → "New repository"
2. Name it: aqj-whatsapp-webhook
3. Leave it Public
4. Click "Create repository"

### Step 3: Upload these files
1. On your new repository page, click "uploading an existing file"
2. Drag in these 3 files: package.json, index.js, README.md
3. Click "Commit changes"

### Step 4: Create a free Render account
Go to https://render.com and sign up using your GitHub account (click "Sign up with GitHub" - this links them automatically).

### Step 5: Deploy the webhook
1. On Render, click "New +" → "Web Service"
2. Choose "Build and deploy from a Git repository"
3. Select your aqj-whatsapp-webhook repository
4. Settings:
   - Name: aqj-whatsapp-webhook
   - Region: pick one close to you (e.g. Frankfurt for UK/Europe)
   - Branch: main
   - Runtime: Node
   - Build Command: npm install
   - Start Command: npm start
   - Instance Type: Free
5. Under "Environment Variables", add one:
   - Key: VERIFY_TOKEN
   - Value: pick any word/phrase, e.g. aqj_secret_2026 (remember this - you'll need it in Meta too)
6. Click "Create Web Service"

### Step 6: Get your webhook URL
Once deployed (takes a minute or two), Render shows a URL like:
https://aqj-whatsapp-webhook.onrender.com

Your Callback URL for Meta will be:
https://aqj-whatsapp-webhook.onrender.com/webhook

### Step 7: Enter details in Meta
In Meta's "Configure Webhooks" screen:
- Callback URL: https://aqj-whatsapp-webhook.onrender.com/webhook
- Verify token: the same value you set in Step 5 (e.g. aqj_secret_2026)
- Click "Verify and save"

If it succeeds, you're connected.

## Checking it's working
Visit: https://aqj-whatsapp-webhook.onrender.com/messages
This shows the most recent messages received (empty at first, until a message arrives).

## Note on the free tier
Render's free tier "sleeps" after 15 minutes of no traffic, and takes about
30-60 seconds to wake up on the next incoming request. For a supplier-message
webhook (not urgent/real-time), this is generally fine - the message just
gets a delayed delivery to this log rather than being lost.
