# OAuth Configuration Guide for Supabase

This guide walks you through setting up Google and Apple OAuth for your Human Rights Platform.

## Prerequisites
- Supabase project at https://app.supabase.com
- Google OAuth credentials
- Apple Developer account (for Apple OAuth)

---

## Google OAuth Setup

### Step 1: Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable these APIs:
   - Google+ API
   - OAuth 2.0 API

4. Go to **Credentials** → **Create Credentials** → **OAuth Client ID**
5. Choose **Web application**
6. Add Authorized Redirect URIs:
   ```
   https://dvrvqaezidcbyxfxysuw.supabase.co/auth/v1/callback
   http://localhost:3000/auth/v1/callback
   ```
   (Replace with your actual Supabase URL)

7. Copy your **Client ID** and **Client Secret**

### Step 2: Add to Supabase

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Go to **Authentication** → **Providers** → **Google**
4. Enable Google provider
5. Paste your Client ID and Client Secret
6. Click **Save**

---

## Apple OAuth Setup

### Step 1: Create Apple Credentials

1. Go to [Apple Developer Account](https://developer.apple.com)
2. Sign in with your Apple ID
3. Go to **Certificates, IDs & Profiles**
4. Under **Identifiers**, create a new **Service IDs**:
   - Identifier: `com.humanrightsplatform.auth` (example)
   - Configure with your domain

5. Create an **App ID** if you don't have one:
   - Enable "Sign in with Apple"

6. Under **Keys**, create a new **Signing Key**:
   - Enable "Sign in with Apple"
   - Download the `.p8` file and save it securely

7. Note your:
   - **Team ID** (from top-right corner)
   - **Key ID** (from the key details)
   - **Service ID** (from step 4)
   - Private Key (contents of .p8 file)

### Step 2: Add to Supabase

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Go to **Authentication** → **Providers** → **Apple**
4. Enable Apple provider
5. Fill in:
   - **Service ID**: From step 1
   - **Team ID**: Your Apple Team ID
   - **Key ID**: From the signing key
   - **Private Key**: Contents of your .p8 file

6. Add to Allowed Redirect URLs:
   ```
   https://dvrvqaezidcbyxfxysuw.supabase.co/auth/v1/callback
   http://localhost:3000/auth/v1/callback
   ```

7. Click **Save**

---

## Testing OAuth in Development

1. Go to your login page: `http://localhost:3000/account/login`
2. Click "Sign in with Google" or "Sign in with Apple"
3. You should be redirected to the provider's login page
4. After authentication, you'll be redirected back to `/account/dashboard`

---

## Production Setup

Before deploying to production:

1. Update redirect URLs in OAuth providers:
   - Google Cloud Console
   - Apple Developer Account

2. Update your Supabase Redirect URLs to include your production domain:
   ```
   https://yourdomain.com/auth/v1/callback
   ```

3. Test OAuth flow on production domain

---

## Environment Variables

Ensure your `.env.local` has:
```
NEXT_PUBLIC_SUPABASE_URL=https://dvrvqaezidcbyxfxysuw.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

---

## Troubleshooting

### "Invalid redirect URI"
- Check that your redirect URI exactly matches what's configured in Supabase and OAuth provider
- Include the protocol (http:// or https://)
- Check for trailing slashes

### OAuth window closes without redirect
- Check browser console for CORS errors
- Verify OAuth credentials are correct
- Ensure redirect URLs are whitelisted

### User not created after OAuth
- Check Supabase database for auth users
- Verify `profiles` table has auto-create trigger
- Check API logs for errors

---

## Security Best Practices

1. Never commit `.env.local` with real credentials
2. Rotate OAuth keys periodically
3. Use different OAuth apps for development and production
4. Keep Apple private key (.p8) secure
5. Monitor auth logs for suspicious activity
