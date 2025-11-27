# Fixing GitHub Secret Push Protection Error

## What Happened
GitHub detected that you tried to push Google OAuth credentials (Client ID and Secret) in your `application.properties` file. These secrets need to be removed from your git history before you can push.

## Files Changed
1. ✅ **application.properties** - Now uses environment variables instead of hardcoded secrets
2. ✅ **application.properties.template** - Template file that can be safely committed
3. ✅ **.gitignore** - Updated to ignore `application.properties` (but allows the template)
4. ✅ **.env.example** - Example file showing required environment variables

## Steps to Clean Up Git History

### Option 1: Remove the Problematic Commit (Recommended if it's your latest commit)

```bash
cd /home/dell/Documents/ESD-master

# Reset to the commit before the one with secrets
git reset --soft HEAD~1

# Stage only the safe files
git add .gitignore
git add AlumniRegistration/src/main/resources/application.properties.template
git add .env.example

# Commit the changes
git commit -m "feat: use environment variables for sensitive configuration"

# Force push (this will overwrite the remote history)
git push origin main --force
```

### Option 2: Use GitHub's Secret Allowlist (Temporary Solution)

If you want to push immediately without removing the commit, you can use GitHub's allowlist URLs:

1. **For Google OAuth Client ID**: https://github.com/kp-0705/Alumni_ESD/security/secret-scanning/unblock-secret/364AbF3hVLz1H7QDOi7mKLmkQHO
2. **For Google OAuth Client Secret**: https://github.com/kp-0705/Alumni_ESD/security/secret-scanning/unblock-secret/364AbH6fPbPgAZM4zWoSZ9eEkGY

**⚠️ WARNING**: This approach is NOT recommended as it leaves your secrets exposed in git history.

### Option 3: Use BFG Repo Cleaner (For Multiple Commits)

If the secrets are in multiple commits:

```bash
# Download BFG (if not already installed)
# Visit: https://rtyley.github.io/bfg-repo-cleaner/

# Clone a fresh copy of your repo
git clone --mirror https://github.com/kp-0705/Alumni_ESD.git

# Run BFG to remove the secrets
java -jar bfg.jar --replace-text passwords.txt Alumni_ESD.git

# Clean up and push
cd Alumni_ESD.git
git reflog expire --expire=now --all && git gc --prune=now --aggressive
git push --force
```

## Setting Up Environment Variables

After cleaning up git history, you need to set up your environment variables:

### For Local Development (Linux/Mac)

Create a `.env` file in the project root (it's already in .gitignore):

```bash
# Create the .env file with your actual values
cat > /home/dell/Documents/ESD-master/.env << 'EOF'
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:8080/api/oauth/oauth2/callback
EOF
```

### Running Spring Boot with Environment Variables

**Option A: Using .env file with Spring Boot**

1. Install `spring-boot-dotenv` dependency in `pom.xml`:

```xml
<dependency>
    <groupId>me.paulschwarz</groupId>
    <artifactId>spring-dotenv</artifactId>
    <version>4.0.0</version>
</dependency>
```

**Option B: Export environment variables manually**

```bash
export DB_USERNAME=your_db_username
export DB_PASSWORD=your_db_password
export GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
export GOOGLE_CLIENT_SECRET=your-client-secret
export GOOGLE_REDIRECT_URI=http://localhost:8080/api/oauth/oauth2/callback

# Then run your application
./mvnw spring-boot:run
```

**Option C: Using IDE configuration** (IntelliJ IDEA)

1. Go to Run → Edit Configurations
2. Add environment variables in the "Environment Variables" field:
   ```
   DB_USERNAME=your_username;DB_PASSWORD=your_password;GOOGLE_CLIENT_ID=your-client-id;GOOGLE_CLIENT_SECRET=your-client-secret
   ```

## For Production/Deployment

Set environment variables in your deployment platform:
- **Heroku**: `heroku config:set GOOGLE_CLIENT_ID=your-value`
- **AWS**: Use Parameter Store or Secrets Manager
- **Docker**: Use `.env` file with docker-compose or pass via `-e` flag
- **Kubernetes**: Use ConfigMaps and Secrets

## Important Security Notes

> [!CAUTION]
> **Your Google OAuth credentials are now exposed in your git history!** Consider rotating them:
> 1. Go to [Google Cloud Console](https://console.cloud.google.com/)
> 2. Navigate to APIs & Services → Credentials
> 3. Delete the old credentials
> 4. Create new OAuth 2.0 Client ID credentials
> 5. Update your `.env` file with the new values

> [!WARNING]
> Never commit the `.env` file or files containing actual secrets to git!

## Verification

After cleaning up, verify:

```bash
# Check that application.properties is ignored
git status

# The output should NOT show application.properties as modified
# It should show application.properties.template if you haven't committed it yet
```

## Next Steps

1. ✅ Choose one of the cleanup options above
2. ✅ Set up environment variables locally
3. ✅ Rotate your Google OAuth credentials (recommended)
4. ✅ Test your application locally
5. ✅ Push your changes to GitHub
