# Windows Quick Start Guide

> **Windows Laptop & PC BYOD Enrollment in 15 Minutes**

---

## Requirements

| Requirement | Details |
|-------------|---------|
| Windows Version | Windows 10 (21H2) or Windows 11 |
| Storage | 5GB free space |
| TPM | TPM 2.0 enabled |
| Admin rights | Local administrator access |

**Check your Windows version:** Settings → System → About → Windows specifications

---

## Quick Enrollment Steps

### Step 1: Open Settings

1. Click **Start** menu
2. Click **Settings** (gear icon) ⚙️
3. Click **Accounts**

---

### Step 2: Connect Work Account

1. Click **Access work or school**
2. Click **Connect**
3. Click **"Join this device to Azure Active Directory"**

---

### Step 3: Sign In

1. Enter your **work email** address
2. Click **Next**
3. Enter your **password**
4. Complete **MFA** on your phone
5. Click **Sign in**

---

### Step 4: Confirm and Join

1. Review the organization information
2. Verify it shows your company name
3. Click **Join**
4. Click **Done**

---

### Step 5: Restart Your Computer

1. Save all open work
2. Click **Start** → **Power** → **Restart**
3. Wait for restart to complete

---

### Step 6: Sign In with Work Account

1. At login screen, your work account should appear
2. If not, click **Other user**
3. Enter your **work email** as username
4. Enter your **password**
5. Wait for Windows to set up your profile (5-10 minutes first time)

---

### Step 7: Verify Enrollment

1. Open **Company Portal** from Start menu
   - (It installs automatically after enrollment)
2. Click **Devices**
3. Select your PC
4. Status should show **"Compliant"** ✓

---

### Step 8: Install Required Apps

From Company Portal → Apps → Install:
- ✅ Microsoft 365 Apps (if not already installed)
- ✅ Microsoft Teams
- ✅ Any department-specific apps

---

## Quick Verification

Run this command to verify enrollment:

1. Press **Windows + R**
2. Type `cmd` and press Enter
3. Type: `dsregcmd /status`
4. Look for:
   - `AzureAdJoined : YES`
   - `EnterpriseJoined : YES` or `MDMUrl` present

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| "Join" option not available | Ensure using Windows 10/11 Pro or Enterprise |
| MFA not working | Ensure phone time is correct (auto-set) |
| Stuck at "Setting up..." | Wait 10-15 min; restart if needed |
| Company Portal not appearing | Search in Microsoft Store |
| BitLocker prompt | Click "Turn on" - required for compliance |

---

## After Enrollment

Your PC will automatically receive:
- Security policies
- Required applications
- Windows updates (managed)
- Endpoint protection

---

## Need Help?

📧 helpdesk@company.com | 📞 ext. 4357

---

*Time to complete: ~15 minutes*
