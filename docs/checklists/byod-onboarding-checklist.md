# BYOD Onboarding Checklist

> **Complete Guide to Bring Your Own Device Enrollment**

This checklist provides a sequential process for onboarding personal devices to the corporate network. Follow each phase in order to ensure successful enrollment.

---

## Phase 1: Prerequisites

Before starting the enrollment process, ensure all prerequisites are met.

### Employee Requirements

- [ ] **Valid employee credentials** - Active directory / SSO account in good standing
- [ ] **Manager approval** - Written or digital approval for BYOD participation
- [ ] **BYOD agreement signed** - Acknowledge acceptable use policy and security requirements
- [ ] **Device eligibility confirmed** - Device meets minimum requirements (see below)
- [ ] **Personal data backup completed** - All personal data backed up before enrollment

### Device Minimum Requirements

| Platform | OS Version | Storage | Other |
|----------|------------|---------|-------|
| iOS | iOS 15.0 or later | 2GB free | Not jailbroken |
| Android | Android 11.0 or later | 2GB free | Not rooted |
| Windows | Windows 10 (21H2) or later | 5GB free | TPM 2.0 enabled |
| macOS | macOS 12 (Monterey) or later | 5GB free | FileVault capable |

### Network Requirements

- [ ] **Stable internet connection** - Wi-Fi or cellular data available
- [ ] **Access to company portal** - Able to reach `https://enroll.company.com`
- [ ] **VPN client ready** (if required) - Downloaded but not yet configured

---

## Phase 2: Enrollment

Complete the device enrollment in your Mobile Device Management (MDM) system.

### Step 2.1: Access Company Portal

- [ ] Open browser and navigate to `https://enroll.company.com`
- [ ] Sign in with corporate credentials (username@company.com)
- [ ] Complete Multi-Factor Authentication (MFA) verification
- [ ] Select **"Enroll New Device"** from the dashboard

### Step 2.2: Download MDM Profile/App

| Platform | Action |
|----------|--------|
| **iOS** | Download and install MDM profile from Settings |
| **Android** | Install Company Portal app from Play Store |
| **Windows** | Run enrollment executable or use Settings → Accounts |
| **macOS** | Download and install MDM profile from System Preferences |

- [ ] MDM profile/app downloaded
- [ ] Installation initiated

### Step 2.3: Accept MDM Permissions

- [ ] Review requested permissions carefully
- [ ] Accept device management profile installation
- [ ] Grant necessary permissions (varies by platform):
  - [ ] Device information access
  - [ ] Location services (if required)
  - [ ] App management capabilities
  - [ ] Security policy enforcement

### Step 2.4: Complete Enrollment Wizard

- [ ] Follow on-screen prompts to completion
- [ ] Device registration confirmed in Company Portal
- [ ] Enrollment status shows **"Active"** or **"Compliant"**

---

## Phase 3: Configuration

Configure required security settings and applications.

### Step 3.1: Security Policies

- [ ] **Device passcode/PIN set** - Meets complexity requirements:
  - Minimum 6 digits/characters
  - No sequential numbers (123456)
  - No repeating characters (111111)
- [ ] **Biometric authentication enabled** (recommended)
  - Face ID / Touch ID (iOS)
  - Fingerprint / Face unlock (Android)
  - Windows Hello (Windows)
  - Touch ID (macOS)
- [ ] **Screen lock timeout configured** - Maximum 5 minutes
- [ ] **Encryption verified** - Device storage is encrypted

### Step 3.2: Required Applications

Install the following corporate applications:

| Application | Purpose | Required |
|-------------|---------|----------|
| Company Portal | Device management | ✅ Yes |
| Microsoft Authenticator | MFA | ✅ Yes |
| Outlook Mobile | Email & Calendar | ✅ Yes |
| Microsoft Teams | Communication | ✅ Yes |
| VPN Client | Secure network access | ⚠️ As needed |
| Endpoint Protection | Security | ✅ Yes |

- [ ] All required apps installed
- [ ] Apps signed in with corporate account
- [ ] Apps syncing correctly

### Step 3.3: Email Configuration

- [ ] Corporate email account added
- [ ] Email syncing successfully
- [ ] Calendar events appearing
- [ ] Contacts synchronizing (if enabled)

### Step 3.4: Network Access

- [ ] Corporate Wi-Fi profile installed (if on-premise)
- [ ] VPN configured and tested (if required)
- [ ] Can access internal resources

---

## Phase 4: Verification

Verify the device is properly enrolled and compliant.

### Compliance Check

- [ ] Open Company Portal app
- [ ] Navigate to **Device Status** or **Compliance**
- [ ] Verify device shows as **"Compliant"**
- [ ] Address any compliance issues flagged:

| Common Issue | Resolution |
|--------------|------------|
| OS update required | Update to latest supported OS version |
| Passcode too weak | Set stronger passcode meeting requirements |
| Encryption not enabled | Enable device encryption in settings |
| Required app missing | Install missing application |

### Functionality Test

Verify access to corporate resources:

- [ ] **Email** - Send and receive test email
- [ ] **Calendar** - View and create calendar events
- [ ] **Teams** - Send a test message
- [ ] **SharePoint/OneDrive** - Access a shared document
- [ ] **VPN** (if applicable) - Connect and access internal site
- [ ] **Internal Apps** - Launch any department-specific applications

---

## Phase 5: Support & Maintenance

Ongoing requirements for maintaining BYOD compliance.

### Ongoing Responsibilities

- [ ] **Keep device updated** - Install OS and security updates promptly
- [ ] **Maintain compliance** - Address any compliance alerts within 24 hours
- [ ] **Report issues** - Contact IT support for any problems
- [ ] **Annual recertification** - Re-sign BYOD agreement annually

### Support Resources

| Resource | Contact/Location |
|----------|------------------|
| IT Help Desk | helpdesk@company.com or ext. 4357 |
| Self-Service Portal | https://support.company.com |
| Knowledge Base | https://kb.company.com/byod |
| Emergency Support | 1-800-XXX-XXXX (24/7) |

### Device Offboarding

When leaving the company or switching devices:

- [ ] Notify IT at least 5 business days before departure
- [ ] Corporate data will be remotely wiped
- [ ] Personal data remains intact (work profile only removed)
- [ ] Return any company-owned accessories

---

## Quick Reference: Enrollment Timeline

| Day | Activity |
|-----|----------|
| Day 1 | Complete prerequisites, sign BYOD agreement |
| Day 1-2 | Perform device enrollment |
| Day 2 | Install required applications |
| Day 2-3 | Complete verification testing |
| Ongoing | Maintain compliance |

---

## Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| Enrollment fails | Ensure stable internet; try different network |
| Profile won't install | Restart device; check OS version compatibility |
| Compliance errors | Check Device Status in Company Portal for specifics |
| Apps won't sync | Sign out and back in; check network connectivity |
| MFA issues | Use backup codes or contact IT for reset |

---

*Document Version: 1.0*  
*Last Updated: January 2026*  
*Owner: IT Security Team*
