# BYOD Decision Tree Guide

> **Navigate Your BYOD Enrollment Path**

Use this decision tree to determine the correct enrollment process based on your device type, ownership, and enrollment status.

---

## Start Here: Device Ownership

```
┌─────────────────────────────────────────────────────────────────┐
│                    WHAT TYPE OF DEVICE?                         │
└─────────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
       ┌──────────┐    ┌──────────┐    ┌──────────┐
       │ Personal │    │ Corporate│    │  Shared/ │
       │  Device  │    │  Owned   │    │  Kiosk   │
       └────┬─────┘    └────┬─────┘    └────┬─────┘
            │               │               │
            ▼               ▼               ▼
      [Go to A]       [Go to B]       [Go to C]
```

---

## Section A: Personal Device (BYOD)

### A1. Is This a New or Previously Enrolled Device?

```
┌─────────────────────────────────────────┐
│         ENROLLMENT STATUS?              │
└─────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        ▼                       ▼
  ┌───────────┐          ┌───────────┐
  │    New    │          │Previously │
  │  Device   │          │ Enrolled  │
  └─────┬─────┘          └─────┬─────┘
        │                      │
        ▼                      ▼
   [Go to A2]            [Go to A5]
```

### A2. Select Your Platform (New Device)

```
┌─────────────────────────────────────────────────────────────────┐
│                    SELECT YOUR PLATFORM                          │
└─────────────────────────────────────────────────────────────────┘
        │              │              │              │
        ▼              ▼              ▼              ▼
   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
   │   iOS   │   │ Android │   │ Windows │   │  macOS  │
   │(iPhone/ │   │         │   │         │   │         │
   │  iPad)  │   │         │   │         │   │         │
   └────┬────┘   └────┬────┘   └────┬────┘   └────┬────┘
        │              │              │              │
        ▼              ▼              ▼              ▼
   [Path A3-iOS] [Path A3-AND] [Path A3-WIN] [Path A3-MAC]
```

---

### A3-iOS: iOS Device Enrollment (iPhone/iPad)

**Prerequisites Check:**
```
iOS 15.0 or later? ─── NO ──→ Update iOS before continuing
        │
       YES
        │
        ▼
Jailbroken? ─── YES ──→ STOP: Jailbroken devices not permitted
        │
        NO
        │
        ▼
2GB free storage? ─── NO ──→ Free up space before continuing
        │
       YES
        │
        ▼
[Proceed to iOS Enrollment]
```

**iOS Enrollment Steps:**
1. ➜ Go to `https://enroll.company.com` in Safari
2. ➜ Sign in with corporate credentials
3. ➜ Tap **"Download Profile"**
4. ➜ Go to **Settings → Profile Downloaded**
5. ➜ Tap **Install** and enter device passcode
6. ➜ Accept Remote Management permissions
7. ➜ Install Company Portal from App Store
8. ➜ Sign in to Company Portal and verify compliance

✅ **Done!** → Proceed to [Verification Checklist](#verification-checklist)

---

### A3-AND: Android Device Enrollment

**Prerequisites Check:**
```
Android 11.0 or later? ─── NO ──→ Update Android before continuing
        │
       YES
        │
        ▼
Rooted? ─── YES ──→ STOP: Rooted devices not permitted
        │
        NO
        │
        ▼
2GB free storage? ─── NO ──→ Free up space before continuing
        │
       YES
        │
        ▼
[Proceed to Android Enrollment]
```

**Android Enrollment Steps:**
1. ➜ Install **Intune Company Portal** from Google Play Store
2. ➜ Open Company Portal and tap **Sign In**
3. ➜ Enter corporate credentials
4. ➜ Review and accept terms
5. ➜ Choose **"Work Profile"** setup (recommended for personal devices)
6. ➜ Accept permissions for device management
7. ➜ Wait for work profile creation
8. ➜ Install required work apps in work profile

✅ **Done!** → Proceed to [Verification Checklist](#verification-checklist)

---

### A3-WIN: Windows Device Enrollment

**Prerequisites Check:**
```
Windows 10 (21H2) or later? ─── NO ──→ Update Windows before continuing
        │
       YES
        │
        ▼
TPM 2.0 available? ─── NO ──→ Check if TPM can be enabled in BIOS
        │
       YES
        │
        ▼
Local admin access? ─── NO ──→ Obtain admin rights or contact IT
        │
       YES
        │
        ▼
[Proceed to Windows Enrollment]
```

**Windows Enrollment Steps:**
1. ➜ Go to **Settings → Accounts → Access work or school**
2. ➜ Click **Connect**
3. ➜ Select **"Join this device to Azure Active Directory"**
4. ➜ Enter corporate email and sign in
5. ➜ Complete MFA verification
6. ➜ Confirm organization details and click **Join**
7. ➜ Restart computer when prompted
8. ➜ Sign in with corporate account
9. ➜ Open Company Portal app (installs automatically) and verify status

✅ **Done!** → Proceed to [Verification Checklist](#verification-checklist)

---

### A3-MAC: macOS Device Enrollment

**Prerequisites Check:**
```
macOS 12 (Monterey) or later? ─── NO ──→ Update macOS before continuing
        │
       YES
        │
        ▼
5GB free storage? ─── NO ──→ Free up space before continuing
        │
       YES
        │
        ▼
Admin access available? ─── NO ──→ Obtain admin password
        │
       YES
        │
        ▼
[Proceed to macOS Enrollment]
```

**macOS Enrollment Steps:**
1. ➜ Go to `https://enroll.company.com` in Safari
2. ➜ Sign in with corporate credentials
3. ➜ Download the MDM enrollment profile
4. ➜ Go to **System Preferences → Profiles**
5. ➜ Double-click the downloaded profile
6. ➜ Click **Install** and enter admin password
7. ➜ Accept Remote Management permissions
8. ➜ Download and install Company Portal from the portal
9. ➜ Open Company Portal and verify device status

✅ **Done!** → Proceed to [Verification Checklist](#verification-checklist)

---

### A5: Previously Enrolled Device

**What's your situation?**

```
┌─────────────────────────────────────────────────────────────────┐
│              PREVIOUSLY ENROLLED DEVICE SCENARIO                 │
└─────────────────────────────────────────────────────────────────┘
                              │
     ┌────────────┬───────────┼───────────┬────────────┐
     ▼            ▼           ▼           ▼            ▼
┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐
│ Device  │ │Returning│ │ Factory │ │Re-enroll│ │Transfer │
│  Reset  │ │  from   │ │  Reset  │ │   Same  │ │to New   │
│  (soft) │ │  Leave  │ │(wiped)  │ │  Device │ │ Employee│
└────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘
     │           │           │           │           │
     ▼           ▼           ▼           ▼           ▼
  [A5.1]      [A5.2]      [A5.3]      [A5.4]      [A5.5]
```

#### A5.1 - Soft Reset (Settings Reset)
- Open Company Portal
- Go to **Device Settings → Check Status**
- Run compliance check
- If issues found, tap **Resolve**
- Most settings will auto-remediate

#### A5.2 - Returning from Leave
- Open Company Portal
- Sign in with credentials
- Complete MFA
- Wait for policy sync
- Verify compliance status
- Re-authenticate email/apps as needed

#### A5.3 - Factory Reset (Complete Wipe)
- Device must be re-enrolled as NEW
- Go back to **[Section A2](#a2-select-your-platform-new-device)**
- Follow full enrollment process

#### A5.4 - Re-enrollment (Same Device)
- Contact IT Help Desk to remove old enrollment
- Wait for confirmation (usually 24 hours)
- Then enroll as NEW device via **[Section A2](#a2-select-your-platform-new-device)**

#### A5.5 - Transfer to New Employee
- Original owner must contact IT to offboard device
- IT will remove enrollment and wipe corporate data
- New employee enrolls as NEW via **[Section A2](#a2-select-your-platform-new-device)**

---

## Section B: Corporate-Owned Device

```
┌─────────────────────────────────────────────────────────────────┐
│          CORPORATE-OWNED DEVICE - NOT BYOD                       │
│                                                                  │
│   Corporate-owned devices follow a different process.            │
│   Please contact IT for corporate device provisioning.           │
│                                                                  │
│   📧 Email: it-provisioning@company.com                          │
│   📞 Phone: ext. 4357                                            │
│   🎫 Portal: https://tickets.company.com/new-device              │
└─────────────────────────────────────────────────────────────────┘
```

**Corporate Device Types:**
- Company-purchased laptops/desktops
- Company-issued phones
- Contractor equipment
- Temporary/loaner devices

➜ These devices use Autopilot/Zero-Touch enrollment managed by IT.

---

## Section C: Shared/Kiosk Devices

```
┌─────────────────────────────────────────────────────────────────┐
│          SHARED/KIOSK DEVICE - SPECIAL ENROLLMENT                │
│                                                                  │
│   Shared devices require specialized configuration.              │
│   Contact IT with the following information:                     │
│                                                                  │
│   • Department/Location                                          │
│   • Number of users expected                                     │
│   • Use case (kiosk, shared workstation, etc.)                   │
│   • Required applications                                        │
│                                                                  │
│   📧 Email: it-shared-devices@company.com                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## Verification Checklist

After completing enrollment, verify:

| Check | Action | Expected Result |
|-------|--------|-----------------|
| ✅ | Open Company Portal → Device Status | Shows "Compliant" |
| ✅ | Send test email | Email sends/receives |
| ✅ | Open Teams | Can see channels and chat |
| ✅ | Access SharePoint | Can view documents |
| ✅ | Connect to VPN (if required) | Connection successful |

---

## Troubleshooting Decision Tree

```
┌─────────────────────────────────────────────────────────────────┐
│                    WHAT'S THE ISSUE?                             │
└─────────────────────────────────────────────────────────────────┘
                              │
    ┌──────────┬──────────────┼──────────────┬──────────┐
    ▼          ▼              ▼              ▼          ▼
┌────────┐ ┌────────┐   ┌──────────┐   ┌────────┐ ┌────────┐
│Enroll- │ │Profile │   │Compliance│   │ App    │ │ Other  │
│ment    │ │Install │   │  Error   │   │ Issues │ │        │
│ Fails  │ │ Fails  │   │          │   │        │ │        │
└───┬────┘ └───┬────┘   └────┬─────┘   └───┬────┘ └───┬────┘
    ▼          ▼             ▼             ▼          ▼
    
ENROLLMENT FAILS:
├── Check internet connection
├── Verify credentials are correct
├── Ensure device meets requirements
├── Try different network (WiFi vs cellular)
└── Contact IT if persists

PROFILE INSTALL FAILS:
├── Restart device and retry
├── Check for existing profiles (remove old ones)
├── Verify OS is updated
├── Check available storage
└── Contact IT if persists

COMPLIANCE ERROR:
├── Open Company Portal
├── View specific compliance issue
├── Follow remediation steps shown
├── Common fixes:
│   ├── Update OS
│   ├── Set stronger passcode
│   ├── Enable encryption
│   └── Install required app
└── Contact IT if cannot resolve

APP ISSUES:
├── Sign out and sign back in
├── Clear app cache
├── Uninstall and reinstall
├── Check for app updates
└── Contact IT if persists

OTHER:
└── Contact IT Help Desk
    📧 helpdesk@company.com
    📞 ext. 4357
```

---

## Quick Reference: Which Path Am I?

| Your Situation | Go To |
|----------------|-------|
| Personal phone/tablet, never enrolled | Section A → A2 → Platform path |
| Personal laptop, never enrolled | Section A → A2 → Platform path |
| Personal device, was enrolled, got reset | Section A → A5 → A5.1 or A5.3 |
| Returning from extended leave | Section A → A5 → A5.2 |
| Company gave me the device | Section B (not BYOD) |
| Setting up shared department device | Section C |

---

*Document Version: 1.0*  
*Last Updated: January 2026*  
*Owner: IT Security Team*
