# BYOD Administration Guide for IT

> **Technical Reference for MDM Administrators and IT Support**

This guide covers the administrative tasks, troubleshooting procedures, and policy configurations for managing the BYOD program.

---

## Table of Contents

1. [Program Overview](#program-overview)
2. [MDM Configuration](#mdm-configuration)
3. [Enrollment Management](#enrollment-management)
4. [Compliance Policies](#compliance-policies)
5. [App Management](#app-management)
6. [Security Configurations](#security-configurations)
7. [Troubleshooting](#troubleshooting)
8. [Offboarding Procedures](#offboarding-procedures)
9. [Reporting & Monitoring](#reporting--monitoring)

---

## Program Overview

### BYOD Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         BYOD Architecture                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────┐     ┌──────────┐     ┌──────────┐                │
│  │  User    │────▶│   MDM    │────▶│  Azure   │                │
│  │ Device   │     │ (Intune) │     │   AD     │                │
│  └──────────┘     └──────────┘     └──────────┘                │
│       │                │                │                        │
│       │                │                │                        │
│       ▼                ▼                ▼                        │
│  ┌──────────┐     ┌──────────┐     ┌──────────┐                │
│  │  Work    │     │ Compli-  │     │Conditio- │                │
│  │ Profile  │     │  ance    │     │nal Access│                │
│  └──────────┘     │ Policies │     │ Policies │                │
│                   └──────────┘     └──────────┘                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Supported Platforms & Enrollment Types

| Platform | Enrollment Type | Work/Personal Separation |
|----------|-----------------|--------------------------|
| iOS/iPadOS | User Enrollment | Managed Apple ID |
| Android | Work Profile | Container-based |
| Windows | Azure AD Join + MDM | Policy-based |
| macOS | User Enrollment | Managed Apple ID |

### Administrative Roles Required

| Task | Required Role |
|------|---------------|
| Policy creation | Intune Administrator |
| Device enrollment | Helpdesk Operator |
| App deployment | Application Administrator |
| Compliance monitoring | Security Reader |
| Full administration | Global Administrator |

---

## MDM Configuration

### Initial Setup Checklist

- [ ] Azure AD tenant configured
- [ ] Intune licenses assigned to users
- [ ] Apple Push Notification certificate uploaded (iOS/macOS)
- [ ] Android Enterprise connected (Managed Google Play)
- [ ] Enrollment restrictions configured
- [ ] Terms of use created
- [ ] Company Portal branding applied
- [ ] Compliance policies created
- [ ] Conditional Access policies configured

### Enrollment Restrictions

Configure in: **Intune Admin Center → Devices → Enrollment restrictions**

**Recommended BYOD Restrictions:**

```
Platform Restrictions:
├── iOS/iPadOS: Allow (Personal devices: Allow)
├── Android: Allow (Personal devices: Allow, Work Profile only)
├── Windows: Allow (Personal devices: Allow)
├── macOS: Allow (Personal devices: Allow)
└── Linux: Block

Device Limit: 3 devices per user

Blocked Manufacturers: None (BYOD - user choice)

OS Version Requirements:
├── iOS: Minimum 15.0
├── Android: Minimum 11.0
├── Windows: Minimum 10.0.19044 (21H2)
└── macOS: Minimum 12.0
```

### Apple Push Notification Service (APNs)

**Annual Renewal Required**

1. Navigate to **Intune → Devices → iOS/iPadOS → iOS enrollment → Apple MDM Push Certificate**
2. Download CSR
3. Go to [Apple Push Certificates Portal](https://identity.apple.com/pushcert)
4. Sign in with Apple ID (use service account, not personal)
5. Renew certificate using the CSR
6. Upload renewed certificate to Intune

⚠️ **Important:** Set calendar reminder for 30 days before expiry. If expired, all iOS devices lose management.

### Android Enterprise Setup

1. Navigate to **Intune → Devices → Android → Android enrollment → Managed Google Play**
2. Click **I agree** to connect Google Play
3. Sign in with managed Google account
4. Approve connection

**Work Profile Configuration:**
- Personal devices: Work Profile enrollment only
- No device-level management for BYOD
- Maintains user privacy

---

## Enrollment Management

### Pre-Enrollment Requirements Verification

Before a user can enroll, verify:

| Requirement | How to Check | Where |
|-------------|--------------|-------|
| Active AD account | AD Users and Computers | Status: Enabled |
| Intune license | M365 Admin → Licenses | License assigned |
| BYOD agreement signed | HR system/ServiceNow | Agreement completed |
| Manager approval | Email or workflow system | Approval documented |

### Manual Enrollment Assistance

**For users who need help enrolling:**

1. **Verify prerequisites** are met (above)
2. **Generate enrollment invitation** (if using invite-based enrollment):
   - Intune → Devices → Enroll devices → Enrollment notifications
   - Create invitation for user
3. **Guide user through process** using end-user documentation
4. **Monitor enrollment** in real-time:
   - Intune → Devices → All devices → Filter by user

### Bulk Enrollment Operations

**Export device list:**
```powershell
# Connect to Microsoft Graph
Connect-MgGraph -Scopes "DeviceManagementManagedDevices.Read.All"

# Export all managed devices
Get-MgDeviceManagementManagedDevice | 
    Select-Object DeviceName, UserPrincipalName, OperatingSystem, 
                  ComplianceState, LastSyncDateTime |
    Export-Csv -Path "ManagedDevices.csv" -NoTypeInformation
```

**Bulk assign policies via group:**
1. Create Azure AD dynamic group based on criteria
2. Assign compliance/configuration policies to group
3. Devices matching criteria automatically receive policies

---

## Compliance Policies

### BYOD Compliance Policy Settings

Navigate to: **Intune → Devices → Compliance policies → Create policy**

#### iOS/iPadOS BYOD Compliance

```yaml
Device Health:
  Jailbroken devices: Block
  
Device Properties:
  Minimum OS version: 15.0
  Maximum OS version: (none)
  
System Security:
  Require password: Yes
  Minimum password length: 6
  Required password type: Alphanumeric
  Maximum minutes of inactivity: 5
  Password expiration (days): (none - BYOD)
  
  Encryption:
    Encryption of data storage: Require
```

#### Android BYOD Compliance (Work Profile)

```yaml
Device Health:
  Rooted devices: Block
  SafetyNet device attestation: Check basic integrity
  
Device Properties:
  Minimum OS version: 11.0
  
System Security:
  Require password to unlock: Yes
  Required password type: Numeric complex
  Minimum password length: 6
  Max minutes of inactivity: 5
  
  Encryption:
    Encryption of data storage: Require
    
  Device Security:
    Block apps from unknown sources: Block (work profile)
```

#### Windows BYOD Compliance

```yaml
Device Health:
  Require BitLocker: Yes
  Require Secure Boot: Yes
  Require code integrity: Yes
  
Device Properties:
  Minimum OS version: 10.0.19044
  
System Security:
  Password:
    Require password: Yes
    Minimum password length: 8
    Password type: Alphanumeric
    Max inactivity minutes: 5
    
  Encryption:
    Require encryption: Yes
    
  Defender:
    Microsoft Defender Antimalware: Require
    Minimum version: (current)
    Real-time protection: Require
```

#### macOS BYOD Compliance

```yaml
Device Health:
  System integrity protection: Require
  
Device Properties:
  Minimum OS version: 12.0
  
System Security:
  Password:
    Require password: Yes
    Minimum password length: 6
    Password type: Alphanumeric
    Max inactivity minutes: 5
    
  Encryption:
    FileVault: Require
    
  Firewall:
    Firewall: Enable
```

### Non-Compliance Actions

Configure graduated response:

| Timeline | Action |
|----------|--------|
| Immediately | Mark device non-compliant |
| 1 day | Send email to user |
| 3 days | Send email to user + manager |
| 7 days | Retire device (remove corporate data) |

---

## App Management

### Required Apps for BYOD

**App Deployment Configuration:**

| App | Deployment Type | Assignment |
|-----|-----------------|------------|
| Company Portal | Required | All BYOD users |
| Microsoft Authenticator | Required | All BYOD users |
| Outlook Mobile | Required | All BYOD users |
| Microsoft Teams | Required | All BYOD users |
| OneDrive | Available | All BYOD users |
| Endpoint Security | Required | All BYOD users |

### App Protection Policies (MAM)

Navigate to: **Intune → Apps → App protection policies**

**iOS/Android MAM Policy:**

```yaml
Data Protection:
  Backup org data to iTunes/Android backup: Block
  Send org data to other apps: Policy managed apps
  Receive data from other apps: Policy managed apps
  Save copies of org data: Block
  Allow cut/copy/paste to/from: Policy managed apps with paste in
  Screen capture: Block
  
Access Requirements:
  PIN for access: Require
  PIN type: Numeric
  Simple PIN: Block
  Minimum PIN length: 6
  Biometric instead of PIN: Allow
  
Conditional Launch:
  Max PIN attempts: 5 (then wipe)
  Offline grace period: 720 minutes (then block)
  Jailbroken/rooted: Block
  Min OS version: (platform minimum)
```

### Managed App Configuration

For apps requiring configuration (e.g., Outlook):

```xml
<dict>
  <key>com.microsoft.outlook.EmailProfile.EmailAccountName</key>
  <string>{{userprincipalname}}</string>
  <key>com.microsoft.outlook.EmailProfile.EmailAddress</key>
  <string>{{mail}}</string>
  <key>IntuneMAMAllowedAccountsOnly</key>
  <string>Enabled</string>
</dict>
```

---

## Security Configurations

### Conditional Access Policies

Navigate to: **Azure AD → Security → Conditional Access**

**Policy: Require compliant device for Office 365**

```yaml
Name: BYOD-Require-Compliant-Device
State: On

Assignments:
  Users: All users
  Exclude: Emergency access accounts, Service accounts
  
  Cloud apps: Office 365
  
  Conditions:
    Device platforms: iOS, Android, Windows, macOS
    Client apps: Mobile apps and desktop clients
    
Access Controls:
  Grant: 
    - Require device to be marked as compliant
    OR
    - Require app protection policy
```

**Policy: Block legacy authentication**

```yaml
Name: Block-Legacy-Auth
State: On

Assignments:
  Users: All users
  Cloud apps: All cloud apps
  
  Conditions:
    Client apps: 
      - Exchange ActiveSync clients
      - Other clients
      
Access Controls:
  Block
```

### Device Configuration Profiles

**iOS Restrictions (BYOD-appropriate):**

```yaml
# Minimal restrictions for BYOD - privacy-respecting
Device Restrictions:
  iCloud:
    Block backup of enterprise books: Yes
    Block enterprise document sync: Yes
    
  General:
    Block untrusted TLS certificates: Yes
    
# Note: Avoid personal restrictions on BYOD
# Focus on work data protection via MAM instead
```

**Windows Configuration (BYOD-appropriate):**

```yaml
# Focus on security without impacting personal use
Device Restrictions:
  Defender:
    Real-time monitoring: Require
    Cloud protection: Require
    
  BitLocker:
    Require encryption: Yes
    
# Use MAM for data protection
# Avoid personal restrictions
```

---

## Troubleshooting

### Common Issues & Resolutions

#### Issue: Enrollment Fails - "User not licensed"

**Symptoms:** User cannot complete enrollment, receives license error

**Resolution:**
1. Verify user has Intune/EMS license in M365 Admin
2. Wait 15 minutes for license sync
3. User signs out of Company Portal completely
4. User signs back in and retries

#### Issue: iOS Profile Won't Install

**Symptoms:** Profile downloads but won't appear in Settings

**Resolution:**
1. Ensure user is using Safari (not Chrome/Firefox)
2. Check for existing MDM profiles: Settings → General → VPN & Device Management
3. Remove old profiles if present
4. Restart device
5. Re-attempt enrollment

#### Issue: Android Work Profile Creation Fails

**Symptoms:** "Work profile could not be created" error

**Resolution:**
1. Check device isn't already managed
2. Verify Android version (11.0+)
3. Ensure Google Play Services updated
4. Clear Company Portal cache: Settings → Apps → Company Portal → Clear Cache
5. Remove and re-add Google account
6. Factory reset may be required as last resort

#### Issue: Device Shows Non-Compliant

**Symptoms:** Device enrolled but marked non-compliant

**Resolution:**
1. Open Company Portal → Devices → Select device
2. Identify specific compliance failures
3. Common fixes:
   - OS update required → User updates device
   - Passcode issue → User sets compliant passcode
   - Encryption off → Guide user to enable
4. Force compliance check: Company Portal → Sync
5. If still failing, check Intune portal for detailed compliance status

#### Issue: Apps Won't Install from Company Portal

**Symptoms:** App installation stuck or failing

**Resolution:**
1. Verify app is assigned to user's group
2. Check device storage (need 2GB+ free)
3. Verify network connectivity
4. iOS: Ensure Apple ID signed in to App Store
5. Android: Ensure Play Store account active
6. Try install from App Store/Play Store directly with work account

### Diagnostic Commands

**Check enrollment status (Windows):**
```cmd
dsregcmd /status
```

**Force policy sync (Windows):**
```powershell
# Trigger Intune sync
Get-ScheduledTask -TaskPath '\Microsoft\Windows\EnterpriseMgmt\' | Start-ScheduledTask
```

**Check MDM enrollment (macOS):**
```bash
sudo profiles list
```

**Collect Intune logs (iOS):**
1. Company Portal → Settings → Send Diagnostic Report
2. Note incident ID provided

**Collect Intune logs (Android):**
1. Company Portal → Menu → Help → Send Logs
2. Note incident ID

### Escalation Paths

| Issue Type | L1 Action | Escalate To |
|------------|-----------|-------------|
| Enrollment failure | Basic troubleshooting | L2 - MDM Team |
| Policy issues | Verify compliance | Security Team |
| App deployment | Check assignments | App Management Team |
| Authentication | Verify credentials | Identity Team |
| Data loss/breach | Document and escalate | Security Incident Response |

---

## Offboarding Procedures

### Standard Employee Departure

**Timeline: Within 5 business days of termination**

1. **Receive termination notification** from HR
2. **Verify device enrollment** in Intune
3. **Initiate selective wipe:**
   - Intune → Devices → Select device → Retire
   - This removes only corporate data
4. **Document action** in ticketing system
5. **Confirm wipe completion** in Intune (check device status)
6. **Remove from BYOD groups** in Azure AD

**Selective Wipe removes:**
- Corporate email accounts
- Corporate apps
- Work profile (Android)
- Managed apps and data
- Wi-Fi/VPN profiles
- Certificates

**Selective Wipe preserves:**
- Personal apps
- Personal data
- Photos, messages
- Personal accounts

### Immediate Termination (Security Risk)

1. **Initiate full wipe** if security concern:
   - Intune → Devices → Select device → Wipe
   - ⚠️ This erases ALL data - use only if required
2. **Disable user account** in Azure AD
3. **Revoke all sessions:**
   - Azure AD → Users → Select user → Revoke sessions
4. **Document incident** and actions taken
5. **Notify security team**

### Device Transfer Between Employees

1. **Unenroll from current user:**
   - User: Company Portal → Remove device
   - OR Admin: Intune → Retire device
2. **Wait 24 hours** for sync
3. **Remove from old user's device list**
4. **New user enrolls as new device**

---

## Reporting & Monitoring

### Key Reports to Monitor

**Device Compliance Report:**
- Intune → Reports → Device compliance → Compliance status
- Review weekly for trends
- Investigate devices non-compliant >3 days

**Enrollment Report:**
- Intune → Reports → Enrollment statistics  
- Track enrollment success rate
- Identify common failure points

**App Installation Report:**
- Intune → Apps → Monitor → App install status
- Verify required apps deployed

### Automated Alerts

Configure in Azure Monitor:

```kusto
// Alert: Device non-compliant for extended period
IntuneDeviceComplianceOrg
| where ComplianceState == "NonCompliant"
| where TimeGenerated > ago(3d)
| summarize count() by DeviceName, UserPrincipalName
```

### Monthly BYOD Metrics

Track these KPIs:

| Metric | Target | Calculation |
|--------|--------|-------------|
| Enrollment success rate | >95% | Successful / Attempted |
| Compliance rate | >98% | Compliant / Total enrolled |
| Mean time to enroll | <30 min | Avg enrollment duration |
| Support tickets per enrollment | <0.1 | Tickets / Enrollments |
| App deployment success | >99% | Successful / Assigned |

---

## Quick Reference Commands

### PowerShell/Graph API

```powershell
# Connect to Microsoft Graph
Connect-MgGraph -Scopes "DeviceManagementManagedDevices.ReadWrite.All"

# Get all BYOD devices
Get-MgDeviceManagementManagedDevice | 
    Where-Object { $_.ManagedDeviceOwnerType -eq "Personal" }

# Force sync specific device
Sync-MgDeviceManagementManagedDevice -ManagedDeviceId "<deviceId>"

# Initiate selective wipe
Remove-MgDeviceManagementManagedDevice -ManagedDeviceId "<deviceId>"
```

### Intune Admin Center Quick Links

| Task | Path |
|------|------|
| View all devices | Devices → All devices |
| Compliance policies | Devices → Compliance policies |
| App protection policies | Apps → App protection policies |
| Enrollment restrictions | Devices → Enrollment restrictions |
| Conditional Access | Endpoint security → Conditional access |
| Audit logs | Tenant admin → Audit logs |

---

*Document Version: 1.0*  
*Last Updated: January 2026*  
*Owner: IT Security Team*  
*Review Cycle: Quarterly*
