# Netlify Deployment Setup

To enable automatic deployments, you need to configure two secrets in your GitHub repository.

## 1. Get Netlify Credentials

### A. Netlify Auth Token
1.  Log in to [Netlify](https://app.netlify.com/).
2.  Go to **User Settings** (click your avatar) -> **Applications** -> **New Access Token**.
3.  Give it a name (e.g., "GitHub Actions") and copy the generated token.

### B. Netlify Site ID
1.  Create a new site on Netlify (drag and drop your `dist` folder manually once, or click "Add new site" -> "Import an existing project").
2.  Go to **Site Settings** -> **General** -> **Site details**.
3.  Copy the **Site ID** (it looks like `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`).

## 2. Add Secrets to GitHub

1.  Go to your GitHub repository: [https://github.com/Jiviashwin/guvi_Training_kecXguvi](https://github.com/Jiviashwin/guvi_Training_kecXguvi)
2.  Click **Settings** -> **Secrets and variables** -> **Actions**.
3.  Click **New repository secret**.
4.  Add the first secret:
    -   **Name**: `NETLIFY_AUTH_TOKEN`
    -   **Secret**: (Paste the token from Step 1A)
5.  Add the second secret:
    -   **Name**: `NETLIFY_SITE_ID`
    -   **Secret**: (Paste the Site ID from Step 1B)

## 3. Trigger Deployment

Once these secrets are saved, the next time you push code to `main`, GitHub Actions will automatically build and deploy your site!
