# macOS Quick Start Guide

> **Mac BYOD Enrollment in 15 Minutes**

---

## Requirements

| Requirement | Details |
|-------------|---------|
| macOS Version | macOS 12 (Monterey) or later |
| Storage | 5GB free space |
| Browser | Safari (recommended) |
| Admin access | Mac admin password |

**Check your macOS version:** Apple menu  → About This Mac

---

## Quick Enrollment Steps

### Step 1: Open Safari and Go to Enrollment Portal

```
🌐 https://enroll.company.com
```

- Sign in with your **work email** and **password**
- Complete **MFA** verification

---

### Step 2: Download the Management Profile

1. Click **"Download Profile"** when prompted
2. Click **Allow** if Safari asks permission
3. Profile downloads to your Downloads folder

---

### Step 3: Open System Settings

**macOS Ventura (13) or later:**
1. Click **Apple menu**  → **System Settings**
2. Scroll down and click **Privacy & Security**
3. Scroll down to find **Profiles**
4. Click on **Profiles**

**macOS Monterey (12):**
1. Click **Apple menu**  → **System Preferences**
2. Click **Profiles**

---

### Step 4: Install the Profile

1. Find the downloaded management profile
2. Double-click to open it
3. Click **Install**
4. Enter your **Mac admin password**
5. Click **Install** again to confirm
6. Review permissions and click **Install** once more

---

### Step 5: Download Company Portal

1. Return to the enrollment portal
2. Download **Company Portal** app
3. Open the downloaded `.pkg` file
4. Follow installer prompts
5. Enter admin password when asked

---

### Step 6: Complete Setup in Company Portal

1. Open **Company Portal** from Applications
2. Click **Sign in**
3. Enter your **work email**
4. Enter your **password**
5. Complete **MFA** verification
6. Follow any remaining prompts

---

### Step 7: Verify Enrollment

1. In Company Portal, click **Devices**
2. Select your Mac
3. Status should show **"Compliant"** ✓

---

### Step 8: Install Required Apps

From Company Portal → Apps → Install:
- ✅ Microsoft Outlook
- ✅ Microsoft Teams
- ✅ Microsoft 365 Apps
- ✅ Any department-specific apps

---

## Enable FileVault (If Prompted)

FileVault encrypts your Mac and is required for compliance:

1. Go to **System Settings** → **Privacy & Security**
2. Scroll to **FileVault**
3. Click **Turn On FileVault**
4. Choose recovery method (recommend: iCloud account)
5. Click **Continue**
6. Mac will encrypt in background

---

## Quick Verification

Check enrollment status in Terminal:

1. Open **Terminal** (Applications → Utilities)
2. Type: `sudo profiles list`
3. Enter your password
4. Look for your company's management profile

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Profile won't download | Ensure using Safari; allow downloads in Safari preferences |
| "Profiles" not in System Settings | Look in Privacy & Security section |
| Install button grayed out | Restart Mac and try again |
| Company Portal won't open | Right-click → Open (first time) |
| FileVault won't enable | Ensure you're logged in as admin user |

---

## After Enrollment

Your Mac will automatically receive:
- Security configurations
- Required applications  
- Certificate for Wi-Fi/VPN
- Endpoint protection

---

## macOS Version-Specific Notes

| Version | System Settings Location |
|---------|-------------------------|
| Sonoma (14) | System Settings → Privacy & Security → Profiles |
| Ventura (13) | System Settings → Privacy & Security → Profiles |
| Monterey (12) | System Preferences → Profiles |

---

## Need Help?

📧 helpdesk@company.com | 📞 ext. 4357

---

*Time to complete: ~15 minutes*
