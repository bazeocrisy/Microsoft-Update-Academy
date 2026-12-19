# Microsoft Update Academy — expert learning depth audit
Reviewed December 19, 2026.

## Review method
Six independent technical reviewers read the actual unified lesson data while adopting the perspective of an enterprise endpoint engineer who wants to independently interpret Microsoft releases and defend deployment decisions. They checked the concepts against Microsoft Learn, official release notes and other primary standards where appropriate. They added original technical explanations, explicit lesson-level references, diagnostic examples and applied questions. The implementation preserves existing teaching, visuals and workshops; exact repeated paragraphs remain available in expandable recap blocks.

## Release evidence
| Measure | Result |
|---|---|
| Modules and lessons reviewed | 28 / 172 |
| New technical teaching words | 23,549 |
| New knowledge checks | 172 |
| Total lesson knowledge checks | 527 |
| Reference entries in registry | 240 |
| Unique URLs referenced by lessons | 201 |
| Final unique reference-registry URLs matched to retrieved sources | 203 |
| Old source URLs opened in web retrieval | 159 (one legacy path repaired) |
| Additional source URLs opened in web retrieval | 64 (two alternate paths repaired) |
| Exact corrections applied | 20 |
| Exact repeated paragraphs placed in expandable recaps | 67 |
| Automated lesson render/source/quiz and progression checks | Passed |
| Independent post-integration regression | 646 screens; 1,936 lesson blocks; all 527 lesson questions; no release blocker |

This is independent self-study; it is not a Microsoft certification, does not access an actual tenant and should not substitute for current Microsoft documentation and the organization’s change process. Release examples are dated; changing Intune features and government-cloud availability must be reverified. This audit verifies the new lesson material and reference paths, not every individual legacy sentence or real-device accessibility behavior. A new knowledge check may require a learner who previously passed a lesson to complete that new check.

## Lesson-by-lesson review

### M01 — Understanding Microsoft Updates

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What is a Microsoft update? | Sound definition; add package trust and test design instead of repeating the school barcode story. | Yes |
| KB, CVE and the update article | Correct, but introductory KB explanation should carry forward article revision and evidence scope. | Yes |
| Quality, feature and OS build | Strong definitions; advanced learner needs an explicit control-plane versus version-transition model. | Yes |
| Cumulative updates and prerequisites | Concept accurate; add why cumulative does not mean standalone and how the distinction changes review. | Yes |
| Windows release cycle: Patch Tuesday, previews and OOB | Release-cycle lesson has excellent dated content; improve by teaching an ongoing source-monitoring workflow. | Yes |
| The hardware behind updates | Clear resource explanation. Add component-store mechanics and an explicit distinction between advertised disk size and operational headroom. | Yes |
| From scan to installation | Accurate lifecycle sequence; advanced learner needs source-vs-payload reasoning to diagnose enterprise networking. | Yes |
| Hotpatch, activation and restart | Correct activation mechanics; add Fast Startup and hotpatch rollback restart caveats. | Yes |
| .NET and Windows are separate servicing streams | Good conceptual introduction; add precision on runtime selection, version lifecycle and audit responsibilities. | Yes |
| Enterprise case study: two update paths | Technically strong; corroborated December example despite an oddly narrow KB applicability heading. Add this reconciliation method. | Yes |

**Documentation supporting new teaching**

- **What is a Microsoft update?:** [Microsoft Learn · Windows Update security](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-security) · [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle)
- **KB, CVE and the update article:** [Microsoft Security Update Guide FAQ — interpret product filters, severity, impact, and exploitation data](https://www.microsoft.com/en-us/msrc/faqs-security-update-guide) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update)
- **Quality, feature and OS build:** [KB5054156 · Windows 11 25H2 enablement package](https://support.microsoft.com/en-us/servicing/os/windows/docs/2025/02/kb5054156-feature-update-to-windows-11-version-25h2-by-using-an-enablement-package) · [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle) · [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information)
- **Cumulative updates and prerequisites:** [Checkpoint cumulative updates and the Microsoft Update Catalog](https://learn.microsoft.com/en-us/windows/deployment/update/catalog-checkpoint-cumulative-updates) · [Servicing stack updates](https://learn.microsoft.com/en-us/windows/deployment/update/servicing-stack-updates) · [Microsoft Learn · Manage the Component Store](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/manage-the-component-store?view=windows-11)
- **Windows release cycle: Patch Tuesday, previews and OOB:** [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle) · [Windows out-of-band (OOB) updates](https://learn.microsoft.com/en-us/windows/deployment/update/windows-oob-updates) · [Windows message center](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center) · [Microsoft Support · December 11, 2026 KB5143899](https://support.microsoft.com/en-gb/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update)
- **The hardware behind updates:** [Microsoft Learn · Manage the Component Store](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/manage-the-component-store?view=windows-11) · [How Windows Update works](https://learn.microsoft.com/en-us/windows/deployment/update/how-windows-update-works) · [Checkpoint cumulative updates and the Microsoft Update Catalog](https://learn.microsoft.com/en-us/windows/deployment/update/catalog-checkpoint-cumulative-updates)
- **From scan to installation:** [Use Windows Update client policies and Windows Server Update Services (WSUS) together](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-wsus) · [Microsoft Learn · Delivery Optimization](https://learn.microsoft.com/en-us/windows/deployment/do/waas-delivery-optimization) · [Microsoft Learn · Windows Update security](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-security) · [How Windows Update works](https://learn.microsoft.com/en-us/windows/deployment/update/how-windows-update-works)
- **Hotpatch, activation and restart:** [Microsoft Learn · System power states](https://learn.microsoft.com/en-us/windows/win32/power/system-power-states) · [Hotpatch updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-hotpatch-updates) · [Windows Autopatch - Frequently Asked Questions (FAQ)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-faq)
- **.NET and Windows are separate servicing streams:** [Select which .NET version to use - .NET](https://learn.microsoft.com/en-us/dotnet/core/versions/selection) · [How .NET applications are deployed](https://learn.microsoft.com/en-us/dotnet/core/deploying/) · [.NET and .NET Core official support policy](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core) · [.NET Framework & Windows OS versions - .NET Framework](https://learn.microsoft.com/en-us/dotnet/framework/install/versions-and-dependencies)
- **Enterprise case study: two update paths:** [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [KB5143587 · Security OOB hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143587-windows-11-24h2-25h2-26h2-security-update) · [Windows message center](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center) · [KB5137282 · .NET Framework for Windows 11 25H2](https://support.microsoft.com/en-us/servicing/dotnetframework/windows-11/25h2/december-8-2026-5137282)

### M02 — How Windows runs software

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Installed files and running code | Use more precise process-model language and stronger evidence than another analogy. | Yes |
| Who handles a print request? | Foundational example correct; additional diagnostic design transfers directly to a real support organization. | Yes |
| Settings, current state and history | Correct; the four-state model generalizes the lesson to Intune policy reasoning. | Yes |
| Trace a service to its running process | Good commands; add PID lifetime and correlation boundaries. | Yes |
| Which runtime did the app load? | Technically correct; add architecture and diagnostic visibility caveats plus selection reasoning. | Yes |
| Why two registry checks disagree | Clear; add account-scope and test-case design to the bitness topic. | Yes |

**Documentation supporting new teaching**

- **Installed files and running code:** [User Mode and Kernel Mode - Windows drivers](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode) · [Process Explorer — inspect active processes, handles and loaded DLLs](https://learn.microsoft.com/en-us/sysinternals/downloads/process-explorer)
- **Who handles a print request?:** [Service programs in Windows](https://learn.microsoft.com/en-us/windows/win32/services/service-programs) · [Win32_Service class - Win32 apps](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-service)
- **Settings, current state and history:** [Win32_Service class - Win32 apps](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-service) · [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs)
- **Trace a service to its running process:** [Service programs in Windows](https://learn.microsoft.com/en-us/windows/win32/services/service-programs) · [Win32_Service class - Win32 apps](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-service) · [Microsoft Learn · Get-Process](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-process?view=powershell-5.1)
- **Which runtime did the app load?:** [Microsoft Learn · Get-Process](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-process?view=powershell-5.1) · [Select which .NET version to use - .NET](https://learn.microsoft.com/en-us/dotnet/core/versions/selection) · [How .NET applications are deployed](https://learn.microsoft.com/en-us/dotnet/core/deploying/)
- **Why two registry checks disagree:** [Registry Redirector - Win32 apps](https://learn.microsoft.com/en-us/windows/win32/winprog64/registry-redirector) · [Registry Keys Affected by WOW64 - Win32 apps](https://learn.microsoft.com/en-us/windows/win32/winprog64/shared-registry-keys)

### M03 — Versions, editions and builds

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What does Windows 11 Enterprise 25H2 mean? | Accurate definitions; improve the exercise by requiring a complete identity and entitlement record. | Yes |
| How to read an OS build | Good definition; more operational parsing guidance and caution against global monotonic comparisons. | Yes |
| Which devices can you compare? | Correct comparability theory; add the practical report-bucket trap that matters in enterprise meetings. | Yes |
| Build a defensible release applicability table | Existing example accurate; turn it into a defensible reproducible data model. | Yes |
| Sort releases without misranking the fleet | Accurate; note that lifecycle and upgrade readiness are separate from monthly security coverage. | Yes |
| Separate package readiness from feature eligibility | Strong prerequisite/hold distinction; add the specific verified Catalog unavailability and manual bypass risk. | Yes |

**Documentation supporting new teaching**

- **What does Windows 11 Enterprise 25H2 mean?:** [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [Supported versions of Windows client](https://learn.microsoft.com/en-us/windows/release-health/supported-versions-windows-client) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update)
- **How to read an OS build:** [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates)
- **Which devices can you compare?:** [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [Supported versions of Windows client](https://learn.microsoft.com/en-us/windows/release-health/supported-versions-windows-client) · [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates)
- **Build a defensible release applicability table:** [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [Supported versions of Windows client](https://learn.microsoft.com/en-us/windows/release-health/supported-versions-windows-client) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update)
- **Sort releases without misranking the fleet:** [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [Windows message center](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center)
- **Separate package readiness from feature eligibility:** [KB5054156 · Windows 11 25H2 enablement package](https://support.microsoft.com/en-us/servicing/os/windows/docs/2025/02/kb5054156-feature-update-to-windows-11-version-25h2-by-using-an-enablement-package) · [Safeguard holds for Windows](https://learn.microsoft.com/en-us/windows/deployment/update/safeguard-holds) · [Use Windows Update client policies and Windows Server Update Services (WSUS) together](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-wsus)

### M04 — From scan to verification

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| How an update becomes an offer | Solid stage overview; add multi-source and source-specific metadata decision reasoning. | Yes |
| When does the fix take effect? | Good stage distinction; additional procedure gives a precise way to verify a required restart. | Yes |
| Can you prove the update finished? | Existing verification exercise is strong; add evidence fitness and limitations. | Yes |
| Correlate scans across different update sources | Correct identifier explanation; add method for handling inconsistent terminology and multi-source joins. | Yes |
| Reconstruct the handoff between servicing logs | Good log correlations; add capture boundary and minimal-intervention reasoning. | Yes |
| Reconcile timestamps before reporting a miss | Accurate dated calculation; make freshness and verification claims explicit. | Yes |

**Documentation supporting new teaching**

- **How an update becomes an offer:** [How Windows Update works](https://learn.microsoft.com/en-us/windows/deployment/update/how-windows-update-works) · [Use Windows Update client policies and Windows Server Update Services (WSUS) together](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-wsus) · [Microsoft Learn · Windows Update security](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-security)
- **When does the fix take effect?:** [Microsoft Learn · System power states](https://learn.microsoft.com/en-us/windows/win32/power/system-power-states) · [How Windows Update works](https://learn.microsoft.com/en-us/windows/deployment/update/how-windows-update-works) · [Hotpatch updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-hotpatch-updates)
- **Can you prove the update finished?:** [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates) · [Microsoft Learn · Get-HotFix](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-hotfix?view=powershell-5.1)
- **Correlate scans across different update sources:** [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs) · [Use Windows Update client policies and Windows Server Update Services (WSUS) together](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-wsus)
- **Reconstruct the handoff between servicing logs:** [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs) · [How Windows Update works](https://learn.microsoft.com/en-us/windows/deployment/update/how-windows-update-works)
- **Reconcile timestamps before reporting a miss:** [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates) · [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs)

### M05 — KBs, CVEs and advisories

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What does a CVE tell you? | Strong first-party explanation; advance to a risk framework useful for vulnerability briefings. | Yes |
| How to read a KB article | Clear introductory KB reading; add section-by-section operational responsibilities and source triangulation. | Yes |
| What proves a fix is installed? | Correct; strengthen the distinction between absent evidence and evidence of absence. | Yes |
| Count exposed devices without counting software twice | Accurate KQL field meanings; add service/data-scope and grain caveats. | Yes |
| Read the boundaries of a release article | Correct article reading; expand the real prerequisite values and practical row structure. | Yes |
| Close vulnerabilities across overlapping product populations | Excellent overlap math; add join-preservation and closure state model. | Yes |

**Documentation supporting new teaching**

- **What does a CVE tell you?:** [Microsoft Security Update Guide FAQ — interpret product filters, severity, impact, and exploitation data](https://www.microsoft.com/en-us/msrc/faqs-security-update-guide) · [Microsoft · Security Update Severity Rating System](https://www.microsoft.com/en-us/msrc/security-update-severity-rating-system) · [Microsoft Exploitability Index](https://www.microsoft.com/en-us/msrc/exploitability-index)
- **How to read a KB article:** [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [KB5143587 · Security OOB hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143587-windows-11-24h2-25h2-26h2-security-update) · [Windows message center](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center)
- **What proves a fix is installed?:** [Microsoft Learn · Get-HotFix](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-hotfix?view=powershell-5.1) · [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [KB5137282 · .NET Framework for Windows 11 25H2](https://support.microsoft.com/en-us/servicing/dotnetframework/windows-11/25h2/december-8-2026-5137282)
- **Count exposed devices without counting software twice:** [DeviceTvmSoftwareVulnerabilities table in the advanced hunting schema - Microsoft Defender XDR](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsoftwarevulnerabilities-table) · [DeviceTvmSoftwareVulnerabilitiesKB table in the advanced hunting schema - Microsoft Defender XDR](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsoftwarevulnerabilitieskb-table) · [Microsoft Learn · DeviceInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-deviceinfo-table) · [Microsoft Learn · DeviceTvmSoftwareInventory](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsoftwareinventory-table)
- **Read the boundaries of a release article:** [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [Checkpoint cumulative updates and the Microsoft Update Catalog](https://learn.microsoft.com/en-us/windows/deployment/update/catalog-checkpoint-cumulative-updates) · [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates)
- **Close vulnerabilities across overlapping product populations:** [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [KB5143587 · Security OOB hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143587-windows-11-24h2-25h2-26h2-security-update) · [KB5137282 · .NET Framework for Windows 11 25H2](https://support.microsoft.com/en-us/servicing/dotnetframework/windows-11/25h2/december-8-2026-5137282) · [Microsoft Learn · Get-HotFix](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-hotfix?view=powershell-5.1)

### M06 — Quality, feature and preview releases

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Quality update or feature update? | Accurate; add lifecycle versus compatibility versus version as separate decisions. | Yes |
| Patch Tuesday and optional previews | Sound definitions; requires explicit publication, offer and completion timeline. | Yes |
| Can one update carry several labels? | Accurate; missing explicit distinction between newly fixed defect and included earlier security content. | Yes |
| Separate code delivery from feature activation | Accurate; add channel limitation and bulk nature of temporary enterprise policy. | Yes |
| Design a preview test that predicts disruption | Accurate scenario; preview group should deliberately exercise the standard path, with rare nonsecurity OOB distinguished. | Yes |
| Classify an OOB by its delivery contract | Verified; add third December OOB and distinction between sync and approval. | Yes |

**Documentation supporting new teaching**

- **Quality update or feature update?:** [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle) · [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [KB5054156: Windows 11 25H2 enablement package](https://support.microsoft.com/en-au/servicing/os/windows/docs/2025/02/kb5054156-feature-update-to-windows-11-version-25h2-by-using-an-enablement-package)
- **Patch Tuesday and optional previews:** [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle) · [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview)
- **Can one update carry several labels?:** [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle) · [Windows out-of-band (OOB) updates](https://learn.microsoft.com/en-us/windows/deployment/update/windows-oob-updates) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update)
- **Separate code delivery from feature activation:** [KB5054156: Windows 11 25H2 enablement package](https://support.microsoft.com/en-au/servicing/os/windows/docs/2025/02/kb5054156-feature-update-to-windows-11-version-25h2-by-using-an-enablement-package) · [Enterprise feature control in Windows 11](https://learn.microsoft.com/en-us/windows/whats-new/temporary-enterprise-feature-control) · [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle)
- **Design a preview test that predicts disruption:** [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle) · [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch) · [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview)
- **Classify an OOB by its delivery contract:** [Windows out-of-band (OOB) updates](https://learn.microsoft.com/en-us/windows/deployment/update/windows-oob-updates) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update) · [KB5144098 · Startup hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5144098-windows-11-24h2-25h2-26h2-security-update)

### M07 — Patch Tuesday and hotpatching

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Planning a hotpatch quarter | Accurate; ensure security-only wording refers exclusively to routine monthly schedule. | Yes |
| Why does a hotpatched PC restart? | Strong introductory treatment; teach installed versus effective and package ownership. | Yes |
| Three out-of-band days in December | Material omission: December 14 OOB corrects the overly simple “two days” narrative. | Yes |
| Schedule upgrades around the hotpatch baseline | Accurate; meaningful scheduling trade-off added. | Yes |
| Budget restarts by device and package | Correct arithmetic; qualify routine security-only wording. | Yes |
| Distinguish catch-up from protective fallback | Accurate; add known-issue authorized path separate from automatic fallback. | Yes |

**Documentation supporting new teaching**

- **Planning a hotpatch quarter:** [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch) · [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview) · [KB5144098 · Startup hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5144098-windows-11-24h2-25h2-26h2-security-update)
- **Why does a hotpatched PC restart?:** [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch) · [Hotpatch updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-hotpatch-updates) · [KB5137282: December .NET Framework security update](https://support.microsoft.com/en-gb/servicing/dotnetframework/windows-11/25h2/december-8-2026-5137282)
- **Three out-of-band days in December:** [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [KB5143587 · Security OOB hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143587-windows-11-24h2-25h2-26h2-security-update) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update) · [KB5143900: December 11 hotpatch OOB](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143900-windows-11-24h2-25h2-26h2-security-update) · [KB5144098 · Startup hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5144098-windows-11-24h2-25h2-26h2-security-update) · [Windows message center](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center)
- **Schedule upgrades around the hotpatch baseline:** [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch) · [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [KB5054156: Windows 11 25H2 enablement package](https://support.microsoft.com/en-au/servicing/os/windows/docs/2025/02/kb5054156-feature-update-to-windows-11-version-25h2-by-using-an-enablement-package)
- **Budget restarts by device and package:** [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch) · [KB5137282: December .NET Framework security update](https://support.microsoft.com/en-gb/servicing/dotnetframework/windows-11/25h2/december-8-2026-5137282) · [Enforce compliance deadlines with policies](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-compliancedeadlines) · [KB5144098 · Startup hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5144098-windows-11-24h2-25h2-26h2-security-update)
- **Distinguish catch-up from protective fallback:** [Hotpatch updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-hotpatch-updates) · [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch) · [KB5143587 · Security OOB hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143587-windows-11-24h2-25h2-26h2-security-update)

### M08 — Servicing stack and checkpoints

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What installs a Windows update? | Accurate; bridge CBS mechanics to diagnostic evidence. | Yes |
| Which older fixes still count? | Strong; adds a current concrete chain and separates architecture from coverage. | Yes |
| When a checkpoint must come first | Technically sound; add actual Microsoft example instead of only A/B/T analogy. | Yes |
| Read the minimum and bundled stack versions | Verified exact dates, minimum and bundled SSU; explicit applicability workflow. | Yes |
| Distinguish supersedence from cumulative coverage | Correct; adds the update-identity revision and path boundary to the evidence model. | Yes |
| Plan checkpoints for multilingual Windows images | Verified; separate current Framework 3.5 change from older FoD practice. | Yes |

**Documentation supporting new teaching**

- **What installs a Windows update?:** [Servicing stack updates](https://learn.microsoft.com/en-us/windows/deployment/update/servicing-stack-updates) · [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs) · [DISM package servicing command-line reference](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/dism-operating-system-package-servicing-command-line-options)
- **Which older fixes still count?:** [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle) · [Checkpoint cumulative updates and the Microsoft Update Catalog](https://learn.microsoft.com/en-us/windows/deployment/update/catalog-checkpoint-cumulative-updates) · [KB5143587 · Security OOB hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143587-windows-11-24h2-25h2-26h2-security-update) · [KB5144098 · Startup hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5144098-windows-11-24h2-25h2-26h2-security-update)
- **When a checkpoint must come first:** [Checkpoint cumulative updates and the Microsoft Update Catalog](https://learn.microsoft.com/en-us/windows/deployment/update/catalog-checkpoint-cumulative-updates) · [DISM package servicing command-line reference](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/dism-operating-system-package-servicing-command-line-options)
- **Read the minimum and bundled stack versions:** [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [Servicing stack updates](https://learn.microsoft.com/en-us/windows/deployment/update/servicing-stack-updates) · [DISM package servicing command-line reference](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/dism-operating-system-package-servicing-command-line-options)
- **Distinguish supersedence from cumulative coverage:** [Windows Update Agent IUpdate properties](https://learn.microsoft.com/en-us/windows/win32/wua_sdk/iupdate-properties) · [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle) · [KB5144098 · Startup hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5144098-windows-11-24h2-25h2-26h2-security-update)
- **Plan checkpoints for multilingual Windows images:** [Checkpoint cumulative updates and the Microsoft Update Catalog](https://learn.microsoft.com/en-us/windows/deployment/update/catalog-checkpoint-cumulative-updates) · [DISM package servicing command-line reference](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/dism-operating-system-package-servicing-command-line-options) · [Framework 3.5 on Windows 11 FAQ](https://learn.microsoft.com/en-us/dotnet/framework/install/dotnet-35-windows-11-faq)

### M09 — What .NET does for an app

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What is .NET? | Sound foundations; deeper mental architecture and distribution model needed. | Yes |
| Is .NET Framework the same product? | Accurate; reinforce product and policy applicability. | Yes |
| Who updates the runtime inside an app? | Accurate; add build restore/runtime selection plus ownership handoff. | Yes |
| Predict which shared runtime an app loads | Accurate; framework name, lookup root and launch context needed. | Yes |
| Separate Framework release detection from patch evidence | Accurate; more evidence-focused than registry detection alone. | Yes |
| Prove which runtime a vendor shipped | Sound procedure; explicitly distinguish single-file and self-contained. | Yes |

**Documentation supporting new teaching**

- **What is .NET?:** [Introduction to .NET - .NET](https://learn.microsoft.com/en-us/dotnet/core/introduction) · [Overview of .NET Framework](https://learn.microsoft.com/en-us/dotnet/framework/get-started/overview) · [Modern .NET releases and support](https://learn.microsoft.com/en-us/dotnet/core/releases-and-support) · [Managed .NET installations on Windows](https://learn.microsoft.com/en-us/dotnet/core/additional-tools/dnim-net-installs)
- **Is .NET Framework the same product?:** [.NET Framework & Windows OS versions - .NET Framework](https://learn.microsoft.com/en-us/dotnet/framework/install/versions-and-dependencies) · [KB5137282: December .NET Framework security update](https://support.microsoft.com/en-gb/servicing/dotnetframework/windows-11/25h2/december-8-2026-5137282) · [Framework 3.5 on Windows 11 FAQ](https://learn.microsoft.com/en-us/dotnet/framework/install/dotnet-35-windows-11-faq) · [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview)
- **Who updates the runtime inside an app?:** [How .NET applications are deployed](https://learn.microsoft.com/en-us/dotnet/core/deploying/) · [Runtime roll forward for .NET Core self-contained app deployments. - .NET](https://learn.microsoft.com/en-us/dotnet/core/deploying/runtime-patch-selection) · [Managed .NET installations on Windows](https://learn.microsoft.com/en-us/dotnet/core/additional-tools/dnim-net-installs)
- **Predict which shared runtime an app loads:** [dotnet command - .NET CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet) · [Select which .NET version to use - .NET](https://learn.microsoft.com/en-us/dotnet/core/versions/selection) · [Troubleshoot modern .NET app launch](https://learn.microsoft.com/en-us/dotnet/core/runtime-discovery/troubleshoot-app-launch) · [Managed .NET installations on Windows](https://learn.microsoft.com/en-us/dotnet/core/additional-tools/dnim-net-installs)
- **Separate Framework release detection from patch evidence:** [Determine which .NET Framework versions are installed - .NET Framework](https://learn.microsoft.com/en-us/dotnet/framework/install/how-to-determine-which-versions-are-installed) · [.NET Framework & Windows OS versions - .NET Framework](https://learn.microsoft.com/en-us/dotnet/framework/install/versions-and-dependencies) · [KB5137282: December .NET Framework security update](https://support.microsoft.com/en-gb/servicing/dotnetframework/windows-11/25h2/december-8-2026-5137282) · [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview)
- **Prove which runtime a vendor shipped:** [How .NET applications are deployed](https://learn.microsoft.com/en-us/dotnet/core/deploying/) · [Single-file application deployment](https://learn.microsoft.com/en-us/dotnet/core/deploying/single-file/overview) · [PowerShell Get-Process reference](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-process) · [Runtime roll forward for .NET Core self-contained app deployments. - .NET](https://learn.microsoft.com/en-us/dotnet/core/deploying/runtime-patch-selection)

### M10 — Microsoft Defender update streams

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What exactly does Defender update? | Accurate; emphasize the current component versions and multiple daily revisions. | Yes |
| How fresh is the protection? | Accurate and practical; strengthen the status categories. | Yes |
| Why is one school behind? | Accurate; teach source ordering and stopping semantics. | Yes |
| Read Defender versions in operating context | Verified; distinguish endpoint security platform and primary AV role, not just versions. | Yes |
| Reconstruct intelligence age across time zones | Accurate; add how evidence types and invalid timestamps affect the denominator. | Yes |
| Diagnose a Defender source failover gap | Correct; add targeted isolation and explicit proof of alternative-source result. | Yes |

**Documentation supporting new teaching**

- **What exactly does Defender update?:** [Microsoft Defender Antivirus updates](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-antivirus-updates) · [Manage how and where Microsoft Defender Antivirus receives updates - Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/manage-protection-updates-microsoft-defender-antivirus) · [Get-MpComputerStatus reference](https://learn.microsoft.com/powershell/module/defender/get-mpcomputerstatus)
- **How fresh is the protection?:** [Get-MpComputerStatus reference](https://learn.microsoft.com/powershell/module/defender/get-mpcomputerstatus) · [Microsoft Defender Antivirus updates](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-antivirus-updates) · [Manage how and where Microsoft Defender Antivirus receives updates - Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/manage-protection-updates-microsoft-defender-antivirus)
- **Why is one school behind?:** [Manage how and where Microsoft Defender Antivirus receives updates - Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/manage-protection-updates-microsoft-defender-antivirus) · [Defender Antivirus Policy CSP](https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-microsoftdefenderantivirus) · [Troubleshoot stale Defender intelligence](https://learn.microsoft.com/en-us/defender-endpoint/troubleshoot-security-intelligence-not-updated)
- **Read Defender versions in operating context:** [Get-MpComputerStatus reference](https://learn.microsoft.com/powershell/module/defender/get-mpcomputerstatus) · [Defender Antivirus passive mode](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-passive-mode) · [Defender for Endpoint and antivirus compatibility](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-windows) · [Defender EDR in block mode](https://learn.microsoft.com/en-us/defender-endpoint/edr-in-block-mode)
- **Reconstruct intelligence age across time zones:** [Get-MpComputerStatus reference](https://learn.microsoft.com/powershell/module/defender/get-mpcomputerstatus) · [Microsoft Defender Antivirus event IDs and error codes - Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/troubleshoot-microsoft-defender-antivirus) · [Manage how and where Microsoft Defender Antivirus receives updates - Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/manage-protection-updates-microsoft-defender-antivirus)
- **Diagnose a Defender source failover gap:** [Troubleshoot stale Defender intelligence](https://learn.microsoft.com/en-us/defender-endpoint/troubleshoot-security-intelligence-not-updated) · [Manage how and where Microsoft Defender Antivirus receives updates - Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/manage-protection-updates-microsoft-defender-antivirus) · [Microsoft Defender Antivirus event IDs and error codes - Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/troubleshoot-microsoft-defender-antivirus) · [Update-MpSignature PowerShell reference](https://learn.microsoft.com/en-us/powershell/module/defender/update-mpsignature?view=windowsserver2025-ps)

### M11 — Drivers, firmware and device models

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| How a driver connects hardware | Strong introductory distinction, with premature firmware material in L1. Teach local identity explicitly to make fleet investigations credible. | Yes |
| Where does firmware run? | Useful; distinguish system/device firmware and limitations of the Windows capsule mechanism. | Yes |
| Who should receive a driver? | Main gap is client-side driver exclusion and Windows Update publication scope. | Yes |
| Why Windows selected the older driver | Technically strong; add exact tie and installation-log guidance. | Yes |
| Read firmware results after reboot | Strong hardware lesson; explicitly label raw ESRT in the status-7 scenario. | Yes |
| Set a model-specific driver release gate | Good applied risk lesson; learner needs to account for older approvals and immutable policy approval type. | Yes |

**Documentation supporting new teaching**

- **How a driver connects hardware:** [Microsoft Learn: Device instance IDs](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/device-instance-ids) · [Hardware ID - Windows drivers](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/hardware-ids) · [Overview of the Driver Package Selection Process - Windows drivers](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/overview-of-the-driver-selection-process)
- **Where does firmware run?:** [Windows UEFI Firmware Update Platform: Implementation Guide - Windows drivers](https://learn.microsoft.com/en-us/windows-hardware/drivers/bringup/windows-uefi-firmware-update-platform) · [ESRT Table Definition - Windows drivers](https://learn.microsoft.com/en-us/windows-hardware/drivers/bringup/esrt-table-definition) · [Firmware Update Status - Windows drivers](https://learn.microsoft.com/en-us/windows-hardware/drivers/bringup/firmware-update-status)
- **Who should receive a driver?:** [Configure Windows Driver Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-driver-update-policy) · [Driver update policy FAQ](https://learn.microsoft.com/en-us/intune/device-updates/windows/driver-updates-faq)
- **Why Windows selected the older driver:** [Overview of the Driver Package Selection Process - Windows drivers](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/overview-of-the-driver-selection-process) · [PnPUtil Command Syntax - Windows drivers](https://learn.microsoft.com/en-us/windows-hardware/drivers/devtest/pnputil-command-syntax) · [Microsoft Learn: Troubleshoot driver signing and installation](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/troubleshooting-driver-signing-installation)
- **Read firmware results after reboot:** [ESRT Table Definition - Windows drivers](https://learn.microsoft.com/en-us/windows-hardware/drivers/bringup/esrt-table-definition) · [Firmware Update Status - Windows drivers](https://learn.microsoft.com/en-us/windows-hardware/drivers/bringup/firmware-update-status) · [Firmware update package and post-restart status mappings](https://learn.microsoft.com/en-us/windows-hardware/drivers/bringup/authoring-an-update-driver-package)
- **Set a model-specific driver release gate:** [Configure Windows Driver Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-driver-update-policy) · [Driver update policy FAQ](https://learn.microsoft.com/en-us/intune/device-updates/windows/driver-updates-faq) · [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan)

### M12 — Boot trust and support lifecycle

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What protects Windows during startup? | Clear concepts, but the chapter should connect boot security to monthly patch evidence rather than conflate them. | Yes |
| When does a Windows release expire? | Historically accurate dates checked; reinforce independent lifecycle and protection decisions. | Yes |
| Why can a supported PC wait? | Good premise; add route-specific limitation and explicit lifecycle escalation. | Yes |
| Distinguish Secure Boot from certificate readiness | Strong; add key hierarchy and sequence-related event distinctions. | Yes |
| Resolve lifecycle collisions on build 26100 | Technically sound; reinforce IoT versus LTSC as separate dimensions. | Yes |
| Investigate a hold after Microsoft resolves it | Useful troubleshooting path; include the third documented endpoint and make practice prompt coherent. | Yes |

**Documentation supporting new teaching**

- **What protects Windows during startup?:** [Secure boot and Trusted Boot](https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/trusted-boot) · [Confirm-SecureBootUEFI (SecureBoot)](https://learn.microsoft.com/en-us/powershell/module/secureboot/confirm-securebootuefi) · [Secure Boot DB and DBX variable update events](https://support.microsoft.com/en-us/servicing/os/windows/2022/06/secure-boot-db-and-dbx-variable-update-events)
- **When does a Windows release expire?:** [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [Windows 11, version 24H2 known issues and notifications](https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-24h2)
- **Why can a supported PC wait?:** [Safeguard holds for Windows](https://learn.microsoft.com/en-us/windows/deployment/update/safeguard-holds) · [Supported versions of Windows client](https://learn.microsoft.com/en-us/windows/release-health/supported-versions-windows-client)
- **Distinguish Secure Boot from certificate readiness:** [Secure Boot DB and DBX variable update events](https://support.microsoft.com/en-us/servicing/os/windows/2022/06/secure-boot-db-and-dbx-variable-update-events) · [Secure boot and Trusted Boot](https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/trusted-boot)
- **Resolve lifecycle collisions on build 26100:** [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [Microsoft Learn: Windows 11 IoT Enterprise LTSC 2024 lifecycle](https://learn.microsoft.com/en-us/lifecycle/products/windows-11-iot-enterprise-ltsc-2024) · [Supported versions of Windows client](https://learn.microsoft.com/en-us/windows/release-health/supported-versions-windows-client)
- **Investigate a hold after Microsoft resolves it:** [Safeguard holds for Windows](https://learn.microsoft.com/en-us/windows/deployment/update/safeguard-holds) · [Windows 11, version 24H2 known issues and notifications](https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-24h2)

### M13 — Enrollment, identity and permission

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Which device are we managing? | Core identity model is sound; specify directory identifier versus Graph object identity. | Yes |
| Does enrollment unlock every feature? | Accurate; emphasize policy-by-policy eligibility and Entra registered versus joined. | Yes |
| Who can view or change policy? | Learner benefits from the tag-versus-target distinction and least privilege. | Yes |
| Reconcile identity after a Windows rebuild | Strong; explicitly use TenantId and avoid deleting historical records. | Yes |
| Separate policy eligibility from monthly servicing | Good distinction; add diagnostic reporting permission as independent readiness. | Yes |
| Trace permission expansion across Intune roles | Accurate advanced RBAC; add concrete review workflow. | Yes |

**Documentation supporting new teaching**

- **Which device are we managing?:** [managedDevice resource type - Microsoft Graph v1.0](https://learn.microsoft.com/en-us/graph/api/resources/intune-devices-manageddevice?view=graph-rest-1.0) · [Troubleshoot devices by using the dsregcmd command - Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-device-dsregcmd) · [What is device identity in Microsoft Entra ID? - Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/devices/overview)
- **Does enrollment unlock every feature?:** [Manage Windows quality updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-quality-updates) · [Troubleshoot devices by using the dsregcmd command - Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-device-dsregcmd) · [Manage Windows Update Ring Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings)
- **Who can view or change policy?:** [Role-based access control (RBAC) with Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/overview) · [Use role-based access control (RBAC) and scope tags for distributed IT - Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/scope-tags) · [Manage Windows quality updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-quality-updates)
- **Reconcile identity after a Windows rebuild:** [Troubleshoot devices by using the dsregcmd command - Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-device-dsregcmd) · [managedDevice resource type - Microsoft Graph v1.0](https://learn.microsoft.com/en-us/graph/api/resources/intune-devices-manageddevice?view=graph-rest-1.0)
- **Separate policy eligibility from monthly servicing:** [Manage Windows quality updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-quality-updates) · [Microsoft Learn: Windows Autopatch prerequisites](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/prepare/windows-autopatch-prerequisites) · [Manage Windows Update Ring Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings)
- **Trace permission expansion across Intune roles:** [Role-based access control (RBAC) with Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/overview) · [Use role-based access control (RBAC) and scope tags for distributed IT - Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/scope-tags)

### M14 — Who controls the update?

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Who sends the update files? | Concepts are accurate; stronger troubleshooting decision sequence helps experienced operators. | Yes |
| What does Windows Autopatch coordinate? | Accurate model; improve connection to live policy timing and ownership. | Yes |
| Which cloud hosts this organization? | Strong enterprise relevance; explicit feature-specific cloud matrix helps avoid generalizing availability. | Yes |
| Trace a download through Delivery Optimization | Data is correct; add time-window and cache-fill reasoning. | Yes |
| Choose between orchestration and client settings | Strong distinction; add active-pause expedite limitation and protection verification. | Yes |
| Validate cloud authority before copying a rollout | Substantive cloud design lesson; malformed practice scenario must not instruct changing cloud. | Yes |

**Documentation supporting new teaching**

- **Who sends the update files?:** [How Windows Update works](https://learn.microsoft.com/en-us/windows/deployment/update/how-windows-update-works) · [How Delivery Optimization works](https://learn.microsoft.com/en-us/windows/deployment/do/delivery-optimization-workflow) · [Windows Update Management Overview](https://learn.microsoft.com/en-us/intune/device-updates/windows/)
- **What does Windows Autopatch coordinate?:** [Windows Autopatch - Frequently Asked Questions (FAQ)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-faq) · [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview) · [Manage Windows Update Ring Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings)
- **Which cloud hosts this organization?:** [Microsoft Intune Government Service overview](https://learn.microsoft.com/en-us/intune/fundamentals/government-service) · [Windows Autopatch - Frequently Asked Questions (FAQ)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-faq) · [Windows Update for Business reports · limitations](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-overview)
- **Trace a download through Delivery Optimization:** [How Delivery Optimization works](https://learn.microsoft.com/en-us/windows/deployment/do/delivery-optimization-workflow) · [Get-DeliveryOptimizationStatus (DeliveryOptimization)](https://learn.microsoft.com/en-us/powershell/module/deliveryoptimization/get-deliveryoptimizationstatus) · [Microsoft Intune Government Service overview](https://learn.microsoft.com/en-us/intune/fundamentals/government-service) · [Microsoft Learn: Connected Cache for Enterprise and Education](https://learn.microsoft.com/en-us/windows/deployment/do/mcc-ent-edu-overview)
- **Choose between orchestration and client settings:** [Manage Windows quality updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-quality-updates) · [Expedite Policies for Windows Quality Updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-expedite-policy) · [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch)
- **Validate cloud authority before copying a rollout:** [Microsoft Graph national cloud deployments - Microsoft Graph](https://learn.microsoft.com/en-us/graph/deployments) · [Microsoft Intune Government Service overview](https://learn.microsoft.com/en-us/intune/fundamentals/government-service) · [Use Windows Update client policies and Windows Server Update Services (WSUS) together](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-wsus) · [Windows Update for Business reports · limitations](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-overview)

### M15 — Rings, deadlines and restarts

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Who gets the update first? | Good timing explanation but independent advancement gate needs explicit treatment. | Yes |
| Which clock is running? | The clock content is accurate; add cloud-policy precedence and active pause caveat. | Yes |
| Can Windows restart during class? | Good fundamental teaching; make no-early-restart and voluntary restart distinctions explicit. | Yes |
| Reconcile ring intent with effective settings | Strong technical nuance; add evidence ordering and ownership. | Yes |
| Calculate the effective Windows 11 restart deadline | Accurate advanced timeline; add automatic versus manual cloud target formulas. | Yes |
| Why a scheduled install can interrupt testing | Good operational case; rewrite fragmented final practice panel. | Yes |

**Documentation supporting new teaching**

- **Who gets the update first?:** [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan) · [Manage Windows Update Ring Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings) · [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview)
- **Which clock is running?:** [Enforce compliance deadlines with policies](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-compliancedeadlines) · [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview) · [Expedite Policies for Windows Quality Updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-expedite-policy)
- **Can Windows restart during class?:** [Enforce compliance deadlines with policies](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-compliancedeadlines) · [Manage Windows restart behavior](https://learn.microsoft.com/en-us/windows/deployment/update/waas-restart) · [Microsoft Learn: Windows quality update end-user experience](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-end-user-exp)
- **Reconcile ring intent with effective settings:** [Manage Windows Update Ring Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings) · [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview) · [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan)
- **Calculate the effective Windows 11 restart deadline:** [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview) · [Enforce compliance deadlines with policies](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-compliancedeadlines) · [UCClientUpdateStatus data schema - Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-schema-ucclientupdatestatus)
- **Why a scheduled install can interrupt testing:** [Enforce compliance deadlines with policies](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-compliancedeadlines) · [Manage Windows restart behavior](https://learn.microsoft.com/en-us/windows/deployment/update/waas-restart) · [Microsoft Learn: Windows quality update end-user experience](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-end-user-exp)

### M16 — Choose the right Intune policy

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Which Windows version should devices run? | Concept is technically accurate but the lesson's lengthy quality-policy material belongs in L2/L5; this adds a durable distinction for a practicing engineer. | Yes |
| Who approves a monthly update? | Solid introduction; experienced learner needs the difference between configured category and per-release decision. | Yes |
| How do update policies work together? | Good policy overlap introduction; missing release/availability distinction and hardware-level verification. | Yes |
| Move from feature deferrals without an offer gap | Correct and already sophisticated; adds the service/endpoint transition boundary and audit artifact. | Yes |
| Trace release approvals across overlapping policies | Strong advanced base; make the control dimensions operational and avoid overinterpreting the enrollment grace. | Yes |
| Predict driver selection after a pause | Technically sound; adds timing plus the documented possible effect on active installs. | Yes |

**Documentation supporting new teaching**

- **Which Windows version should devices run?:** [Configure Windows Feature Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-feature-update-policy) · [Safeguard holds for Windows](https://learn.microsoft.com/en-us/windows/deployment/update/safeguard-holds)
- **Who approves a monthly update?:** [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview)
- **How do update policies work together?:** [Configure Windows Driver Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-driver-update-policy) · [Manage Windows Update Ring Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings)
- **Move from feature deferrals without an offer gap:** [Configure Windows Feature Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-feature-update-policy) · [Safeguard holds for Windows](https://learn.microsoft.com/en-us/windows/deployment/update/safeguard-holds) · [Co-management Workloads - Configuration Manager](https://learn.microsoft.com/en-us/intune/configmgr/comanage/workloads)
- **Trace release approvals across overlapping policies:** [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview) · [Manage Windows quality updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-quality-updates)
- **Predict driver selection after a pause:** [Configure Windows Driver Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-driver-update-policy)

### M17 — Hotpatch eligibility and expedite

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Is this PC ready for hotpatching? | The existing first lesson repeats introductory text and includes long expedite digression; focus eligibility on distinct evidence stages. | Yes |
| Why did these laptops diverge? | Good examples; add the critical monitoring path and distinguish lineage from installation events. | Yes |
| When should a team expedite? | Good introductory distinction; needs disciplined eligibility and risk-driven decision artifact. | Yes |
| Audit hotpatch readiness from endpoint artifacts | Accurate endpoint guidance; the key added distinction is observed enrollment vs actual update installation. | Yes |
| Explain a return to standard servicing | Already strong; adds separation of security coverage from hotpatch adoption as an operating metric. | Yes |
| Set an expedite target and restart budget | Accurate detailed base; clarify that newer superseding update is subject to relevant deferral and separate restart causes. | Yes |

**Documentation supporting new teaching**

- **Is this PC ready for hotpatching?:** [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch) · [Hotpatch updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-hotpatch-updates) · [Manage Windows quality updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-quality-updates)
- **Why did these laptops diverge?:** [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch) · [Hotpatch updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-hotpatch-updates) · [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information)
- **When should a team expedite?:** [Expedite Policies for Windows Quality Updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-expedite-policy) · [Windows out-of-band (OOB) updates](https://learn.microsoft.com/en-us/windows/deployment/update/windows-oob-updates)
- **Audit hotpatch readiness from endpoint artifacts:** [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch) · [Hotpatch updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-hotpatch-updates)
- **Explain a return to standard servicing:** [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch) · [Hotpatch updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-hotpatch-updates) · [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information)
- **Set an expedite target and restart budget:** [Expedite Policies for Windows Quality Updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-expedite-policy)

### M18 — Design a staged deployment

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What makes a pilot representative? | Useful basics but needs defining validation evidence and explicit nonrepresentativeness. | Yes |
| When is it safe to expand? | Lesson handles this correctly; strengthens explicit precommitted advancement model and decision documentation. | Yes |
| Who can pause and resume? | Missing operational propagation and recovery timing caveats; these matter to change leadership. | Yes |
| Design a pilot that exposes concentrated risk | Already analytical; adds distinction between detecting a defect and estimating population incidence. | Yes |
| Calculate expansion thresholds with missing reports | Strong math base; add count formulas and separate allowed unknowns as advance agreement. | Yes |
| Choose the narrowest effective deployment pause | Correct granularity; add overlap checking and evidence of instruction propagation. | Yes |

**Documentation supporting new teaching**

- **What makes a pilot representative?:** [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan)
- **When is it safe to expand?:** [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan) · [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates)
- **Who can pause and resume?:** [Manage Windows Update Ring Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings) · [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan)
- **Design a pilot that exposes concentrated risk:** [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan) · [Configure Windows Driver Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-driver-update-policy)
- **Calculate expansion thresholds with missing reports:** [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan) · [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates)
- **Choose the narrowest effective deployment pause:** [Windows quality updates and .NET Framework updates](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview) · [Manage Windows Update Ring Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings)

### M19 — Read compliance reports honestly

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What does this report measure? | Strong base; centers the report's measurement vs policy-compliance distinction. | Yes |
| Where did the evidence come from? | Good cloud boundary; strengthen concrete latency and distinguish initial enrollment from daily refresh. | Yes |
| Why can two percentages be correct? | Correct and engaging; add missingness and a conditional bound to communicate uncertainty. | Yes |
| Separate exact builds from security coverage | Sound advanced content; critical new parser warning applies directly to enterprise reporting. | Yes |
| Reconstruct service and client state transitions | Strong, accurate advanced lesson; reinforce schema caveats and data relationships. | Yes |
| Reconcile duplicate observations and population changes | Good example; clarify identity and need for a reproducible, as-of dataset. | Yes |

**Documentation supporting new teaching**

- **What does this report measure?:** [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates) · [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information)
- **Where did the evidence come from?:** [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates) · [Windows Update for Business reports · limitations](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-overview) · [Use the Windows Update for Business reports data - Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-use) · [Prerequisites for Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-prerequisites)
- **Why can two percentages be correct?:** [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates) · [Use the Windows Update for Business reports data - Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-use)
- **Separate exact builds from security coverage:** [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates) · [Windows 11 releases, KBs and build history](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information) · [KB5135566 · Monthly cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5135566-windows-11-24h2-25h2-26h2-security-update)
- **Reconstruct service and client state transitions:** [UCClientUpdateStatus data schema - Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-schema-ucclientupdatestatus) · [UCServiceUpdateStatus data schema - Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-schema-ucserviceupdatestatus) · [UCClient data schema - Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-schema-ucclient) · [Use the Windows Update for Business reports data - Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-use)
- **Reconcile duplicate observations and population changes:** [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates) · [managedDevice resource type - Microsoft Graph v1.0](https://learn.microsoft.com/en-us/graph/api/resources/intune-devices-manageddevice?view=graph-rest-1.0) · [Use the Windows Update for Business reports data - Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-use)

### M20 — Diagnose a missing update

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Where did the update stop? | Strong detailed base, but distill workflow into diagnostic hypothesis and ownership. | Yes |
| Why was no update offered? | Appropriate intro; separate hold applicability from installation-error diagnosis. | Yes |
| Build a timeline before changing anything | Good method; adds specific Microsoft-documented log purpose and static generated-log caveat. | Yes |
| Locate the first unsupported state transition | Accurate diagnostic grouping; reinforce that classification should follow evidence rather than dashboard label. | Yes |
| Identify the authority behind a missing offer | Accurate; teach class routing as a matrix rather than a monolithic scan authority. | Yes |
| Interpret 0x800f081f against servicing history | Technically correct historical example; reinforce mitigation versus permanent resolution and precise matching. | Yes |

**Documentation supporting new teaching**

- **Where did the update stop?:** [How Windows Update works](https://learn.microsoft.com/en-us/windows/deployment/update/how-windows-update-works) · [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs)
- **Why was no update offered?:** [Safeguard holds for Windows](https://learn.microsoft.com/en-us/windows/deployment/update/safeguard-holds) · [Use Windows Update client policies and Windows Server Update Services (WSUS) together](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-wsus) · [How Windows Update works](https://learn.microsoft.com/en-us/windows/deployment/update/how-windows-update-works)
- **Build a timeline before changing anything:** [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs) · [How Windows Update works](https://learn.microsoft.com/en-us/windows/deployment/update/how-windows-update-works)
- **Locate the first unsupported state transition:** [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates) · [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs) · [How Windows Update works](https://learn.microsoft.com/en-us/windows/deployment/update/how-windows-update-works)
- **Identify the authority behind a missing offer:** [Use Windows Update client policies and Windows Server Update Services (WSUS) together](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-wsus) · [Safeguard holds for Windows](https://learn.microsoft.com/en-us/windows/deployment/update/safeguard-holds)
- **Interpret 0x800f081f against servicing history:** [Windows 11, version 25H2 known issues and notifications](https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-25H2) · [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update)

### M21 — PowerShell, logs and DISM

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What does Get-WindowsUpdateLog produce? | Keep the strong snapshot exercise; add collection provenance and reproducible remote/offline artifact workflow. | Yes |
| Which log answers your question? | Correct log mapping; expand to decision tree, provider roles, transaction corroboration. | Yes |
| Inspect or repair a Windows image? | Current options correct; add differentiation from SFC and non-corruption hypotheses. | Yes |
| Read a bounded PowerShell evidence sample | Accurate bounded sample; add reproducible query and evidence export design. | Yes |
| Match update identities across trace files | Correct use of update GUID/revision; add scoped join and unstable process context. | Yes |
| Evaluate DISM results and repair-source readiness | Good source planning; add concrete known issue and revised guidance. Do not confuse error resemblance with causality. | Yes |

**Documentation supporting new teaching**

- **What does Get-WindowsUpdateLog produce?:** [Get-WindowsUpdateLog cmdlet](https://learn.microsoft.com/en-us/powershell/module/windowsupdate/get-windowsupdatelog?view=windowsserver2022-ps) · [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs)
- **Which log answers your question?:** [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs) · [Troubleshoot Windows Update issues](https://learn.microsoft.com/en-us/troubleshoot/windows-client/installing-updates-features-roles/windows-update-issues-troubleshooting) · [Common Windows Update errors - Windows Client](https://learn.microsoft.com/en-us/troubleshoot/windows-client/installing-updates-features-roles/common-windows-update-errors)
- **Inspect or repair a Windows image?:** [Microsoft Learn: Repair a Windows image](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/repair-a-windows-image?view=windows-11) · [Configure a Windows repair source](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/configure-a-windows-repair-source) · [Common Windows Update errors - Windows Client](https://learn.microsoft.com/en-us/troubleshoot/windows-client/installing-updates-features-roles/common-windows-update-errors) · [Troubleshoot Windows Update issues](https://learn.microsoft.com/en-us/troubleshoot/windows-client/installing-updates-features-roles/windows-update-issues-troubleshooting)
- **Read a bounded PowerShell evidence sample:** [Get-WinEvent cmdlet](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent?view=powershell-7.6) · [Create efficient Get-WinEvent queries](https://learn.microsoft.com/en-us/powershell/scripting/samples/creating-get-winevent-queries-with-filterhashtable?view=powershell-7.6) · [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs)
- **Match update identities across trace files:** [Windows Update log files](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-logs) · [Windows 11 release information](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information?trk=article-ssr-frontend-pulse-little-text-block)
- **Evaluate DISM results and repair-source readiness:** [Configure a Windows repair source](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/configure-a-windows-repair-source) · [Microsoft Learn: Repair a Windows image](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/repair-a-windows-image?view=windows-11) · [December 10, 2026: KB5143579](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update?trk=public_post_comment-text) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update) · [Repair by reinstalling your current version](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/fix-issues-by-reinstalling-the-current-version-of-windows)

### M22 — Recover from a regression

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Did the update cause the problem? | Strong symptom example; teach controlled comparison and collateral known-issue review. | Yes |
| How does Known Issue Rollback work? | Mechanism correct; specify cloud MDM option, security-content distinction and the temporary mitigation lifecycle. | Yes |
| Choose and verify a recovery path | Correct recovery hierarchy; add supported Windows 11 recovery branches and consequences. | Yes |
| Measure a regression inside the affected population | Math correct; make conditional denominator and test completion actionable. | Yes |
| Interpret a Disabled Known Issue Rollback policy | Correct counterintuitive setting; add MDM and distinguish deployment stages. | Yes |
| Determine whether package removal is reversible | ResetBase chronology correct; expand package-specific and security fallback design. | Yes |

**Documentation supporting new teaching**

- **Did the update cause the problem?:** [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update) · [December 10, 2026: KB5143579](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update?trk=public_post_comment-text) · [Resolved issues in Windows 11, version 26H2](https://learn.microsoft.com/en-us/windows/release-health/resolved-issues-windows-11-26h2) · [Windows 11 release information](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information?trk=article-ssr-frontend-pulse-little-text-block)
- **How does Known Issue Rollback work?:** [Use Group Policy to deploy a Known Issue Rollback - Windows Client](https://learn.microsoft.com/en-us/troubleshoot/windows-client/group-policy/use-group-policy-to-deploy-known-issue-rollback) · [Windows out-of-band (OOB) updates](https://learn.microsoft.com/en-us/windows/deployment/update/windows-oob-updates)
- **Choose and verify a recovery path:** [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update) · [Use Group Policy to deploy a Known Issue Rollback - Windows Client](https://learn.microsoft.com/en-us/troubleshoot/windows-client/group-policy/use-group-policy-to-deploy-known-issue-rollback) · [How to uninstall a Windows Update](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/how-to-uninstall-a-windows-update) · [Repair by reinstalling your current version](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/fix-issues-by-reinstalling-the-current-version-of-windows) · [Windows Recovery Environment](https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-recovery-environment)
- **Measure a regression inside the affected population:** [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update) · [Windows out-of-band (OOB) updates](https://learn.microsoft.com/en-us/windows/deployment/update/windows-oob-updates) · [Use the Windows Update for Business reports data - Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-use)
- **Interpret a Disabled Known Issue Rollback policy:** [Use Group Policy to deploy a Known Issue Rollback - Windows Client](https://learn.microsoft.com/en-us/troubleshoot/windows-client/group-policy/use-group-policy-to-deploy-known-issue-rollback) · [Windows 11 release information](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information?trk=article-ssr-frontend-pulse-little-text-block)
- **Determine whether package removal is reversible:** [Clean up the WinSxS folder](https://learn.microsoft.com/en-ie/windows-hardware/manufacture/desktop/clean-up-the-winsxs-folder?view=windows-11) · [DISM package servicing options](https://learn.microsoft.com/windows-hardware/manufacture/desktop/dism-operating-system-package-servicing-command-line-options) · [How to uninstall a Windows Update](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/how-to-uninstall-a-windows-update) · [Windows Recovery Environment](https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-recovery-environment) · [Repair by reinstalling your current version](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/fix-issues-by-reinstalling-the-current-version-of-windows)

### M23 — Prioritize vulnerabilities

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What does a severity score measure? | Good score definition; add MSRC severity/impact/product matching and operational triage. | Yes |
| Has exploitation actually been observed? | Signals correctly distinguished; give a real MSRC/Defender evidence record. | Yes |
| Who owns the next decision? | Good governance; add product-level remediation and independent control validation. | Yes |
| Compare CVSS assessments without mixing assumptions | Existing v4 fields accurate; flesh out changed metrics and avoid apples-to-oranges scoring. | Yes |
| Separate exploit availability from observed exploitation | Correct ordinal direction; add missing-index handling and advisory-vs-device time distinction. | Yes |
| Reconcile Defender findings with endpoint counts | Sound dedup; add exact distinct method, missing enrichment warning, and freshness reconciliation. | Yes |

**Documentation supporting new teaching**

- **What does a severity score measure?:** [Microsoft Security Update Guide FAQ — interpret product filters, severity, impact, and exploitation data](https://www.microsoft.com/en-us/msrc/faqs-security-update-guide) · [FIRST CVSS v4 specification](https://www.first.org/cvss/v4.0/specification-document) · [Defender Vulnerability Management exposure score](https://learn.microsoft.com/en-us/defender-vulnerability-management/tvm-exposure-score)
- **Has exploitation actually been observed?:** [Microsoft Security Update Guide FAQ — interpret product filters, severity, impact, and exploitation data](https://www.microsoft.com/en-us/msrc/faqs-security-update-guide) · [Microsoft Exploitability Index](https://www.microsoft.com/en-us/msrc/exploitability-index) · [DeviceTvmSoftwareVulnerabilitiesKB table in the advanced hunting schema - Microsoft Defender XDR](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsoftwarevulnerabilitieskb-table) · [Defender Vulnerability Management exposure score](https://learn.microsoft.com/en-us/defender-vulnerability-management/tvm-exposure-score)
- **Who owns the next decision?:** [Microsoft Security Update Guide FAQ — interpret product filters, severity, impact, and exploitation data](https://www.microsoft.com/en-us/msrc/faqs-security-update-guide) · [Microsoft Exploitability Index](https://www.microsoft.com/en-us/msrc/exploitability-index) · [Defender security recommendations](https://learn.microsoft.com/en-us/defender-vulnerability-management/tvm-security-recommendation) · [Defender Vulnerability Management exposure score](https://learn.microsoft.com/en-us/defender-vulnerability-management/tvm-exposure-score)
- **Compare CVSS assessments without mixing assumptions:** [FIRST CVSS v4 specification](https://www.first.org/cvss/v4.0/specification-document) · [Microsoft Security Update Guide FAQ — interpret product filters, severity, impact, and exploitation data](https://www.microsoft.com/en-us/msrc/faqs-security-update-guide) · [Defender Vulnerability Management exposure score](https://learn.microsoft.com/en-us/defender-vulnerability-management/tvm-exposure-score)
- **Separate exploit availability from observed exploitation:** [Microsoft Exploitability Index](https://www.microsoft.com/en-us/msrc/exploitability-index) · [Microsoft Security Update Guide FAQ — interpret product filters, severity, impact, and exploitation data](https://www.microsoft.com/en-us/msrc/faqs-security-update-guide) · [DeviceTvmSoftwareVulnerabilitiesKB table in the advanced hunting schema - Microsoft Defender XDR](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsoftwarevulnerabilitieskb-table) · [Defender security recommendations](https://learn.microsoft.com/en-us/defender-vulnerability-management/tvm-security-recommendation)
- **Reconcile Defender findings with endpoint counts:** [DeviceTvmSoftwareVulnerabilities table in the advanced hunting schema - Microsoft Defender XDR](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsoftwarevulnerabilities-table) · [DeviceTvmSoftwareVulnerabilitiesKB table in the advanced hunting schema - Microsoft Defender XDR](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsoftwarevulnerabilitieskb-table) · [Hunt for exposed devices](https://learn.microsoft.com/en-us/defender-vulnerability-management/tvm-hunt-exposed-devices) · [Kusto dcount approximation](https://learn.microsoft.com/en-us/kusto/query/dcount-aggregation-function)

### M24 — Respond to an emergency OOB

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Read an out-of-band release notice | Core already strong; add systematic notice reading, change-log freshness and separate .NET evidence. | Yes |
| Can this update be expedited? | Correct missing-target logic, but essential modern picker, pause and actual service mechanics were too implicit. | Yes |
| Brief the incident lead | Correct independent numerators; add lifecycle and freshness-based handoff. | Yes |
| Read an emergency release by delivery channel | Correct the omission of WSUS manual import for KB5143899 and distinguish expedite service vs routine WUfB availability. | Yes |
| Test emergency eligibility and the restart clock | Dates and stack minimum verified; add Health Tools version distinction and applicability of zero-day setting. | Yes |
| Defend an emergency change across time zones | Strong gate separation; add hotpatch/Framework coverage exception and reporting-lag protection. | Yes |

**Documentation supporting new teaching**

- **Read an out-of-band release notice:** [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle) · [Windows out-of-band (OOB) updates](https://learn.microsoft.com/en-us/windows/deployment/update/windows-oob-updates) · [December 10, 2026: KB5143579](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update?trk=public_post_comment-text) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update)
- **Can this update be expedited?:** [Expedite Policies for Windows Quality Updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-expedite-policy) · [Manage Windows quality updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-quality-updates) · [Windows out-of-band (OOB) updates](https://learn.microsoft.com/en-us/windows/deployment/update/windows-oob-updates) · [December 10, 2026: KB5143579](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update?trk=public_post_comment-text) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update)
- **Brief the incident lead:** [Windows out-of-band (OOB) updates](https://learn.microsoft.com/en-us/windows/deployment/update/windows-oob-updates) · [Expedite Policies for Windows Quality Updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-expedite-policy) · [Use the Windows Update for Business reports data - Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-use) · [Windows Update for Business reports data schema](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-schema)
- **Read an emergency release by delivery channel:** [December 10, 2026: KB5143579](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update?trk=public_post_comment-text) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update) · [Windows out-of-band (OOB) updates](https://learn.microsoft.com/en-us/windows/deployment/update/windows-oob-updates) · [Checkpoint cumulative updates and Microsoft Update Catalog](https://learn.microsoft.com/en-gb/windows/deployment/update/catalog-checkpoint-cumulative-updates) · [Expedite Policies for Windows Quality Updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-expedite-policy)
- **Test emergency eligibility and the restart clock:** [December 10, 2026: KB5143579](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update?trk=public_post_comment-text) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update) · [Expedite Policies for Windows Quality Updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-expedite-policy) · [DISM package servicing options](https://learn.microsoft.com/windows-hardware/manufacture/desktop/dism-operating-system-package-servicing-command-line-options)
- **Defend an emergency change across time zones:** [Windows out-of-band (OOB) updates](https://learn.microsoft.com/en-us/windows/deployment/update/windows-oob-updates) · [December 10, 2026: KB5143579](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update?trk=public_post_comment-text) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update) · [Use the Windows Update for Business reports data - Windows Update for Business reports](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-use) · [Windows Update for Business reports data schema](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-schema)

### M25 — Hybrid update architecture

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Who sets the update rules? | Original lesson accurate; advanced policy-type nuance and four-plane model added. | Yes |
| Where does Windows look for updates? | Accurate; adds Windows 11-specific default and retirement of Dual Scan. | Yes |
| Where do the files come from? | Accurate; adds integrity and fallback mechanism. | Yes |
| Prove a workload transfer took effect | Accurate; strengthens evidence protocol. | Yes |
| Decode a split scan-source configuration | Accurate; adds channel-specific OOB transfer case. | Yes |
| Measure peer contribution without double counting | Accurate; preserves scopes and explains restricted peer statistics. | Yes |

**Documentation supporting new teaching**

- **Who sets the update rules?:** [Co-management Workloads - Configuration Manager](https://learn.microsoft.com/en-us/intune/configmgr/comanage/workloads) · [Switch co-management workloads - Configuration Manager](https://learn.microsoft.com/en-us/intune/configmgr/comanage/how-to-switch-workloads) · [Use Windows Update client policies and Windows Server Update Services (WSUS) together](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-wsus)
- **Where does Windows look for updates?:** [Use Windows Update client policies and Windows Server Update Services (WSUS) together](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-wsus) · [Update Policy CSP](https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-Update)
- **Where do the files come from?:** [How Delivery Optimization works](https://learn.microsoft.com/en-us/windows/deployment/do/delivery-optimization-workflow)
- **Prove a workload transfer took effect:** [Switch co-management workloads - Configuration Manager](https://learn.microsoft.com/en-us/intune/configmgr/comanage/how-to-switch-workloads) · [Co-management Workloads - Configuration Manager](https://learn.microsoft.com/en-us/intune/configmgr/comanage/workloads) · [Log file reference - Configuration Manager](https://learn.microsoft.com/en-us/intune/configmgr/core/plan-design/hierarchy/log-files)
- **Decode a split scan-source configuration:** [Update Policy CSP](https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-Update) · [Use Windows Update client policies and Windows Server Update Services (WSUS) together](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-wsus) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update)
- **Measure peer contribution without double counting:** [Get-DeliveryOptimizationStatus](https://learn.microsoft.com/powershell/module/deliveryoptimization/get-deliveryoptimizationstatus) · [How Delivery Optimization works](https://learn.microsoft.com/en-us/windows/deployment/do/delivery-optimization-workflow)

### M26 — Read-only reporting automation

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| What should a monthly inventory collect? | Original accurate; emphasizes management record semantics. | Yes |
| When is a collection complete? | Accurate; adds zero-row continuation corner case. | Yes |
| Can someone reproduce your numbers? | Accurate; adds documented report cache and three-clock model. | Yes |
| Specify a defensible Graph collection contract | Accurate; clarifies why data projection is privacy control, not authorization boundary. | Yes |
| Recover a throttled inventory without inflating totals | Accurate; adds retry-token and SDK boundary. | Yes |
| Reconcile identity, timing and denominator drift | Accurate; adds one-to-many reconciliation example. | Yes |

**Documentation supporting new teaching**

- **What should a monthly inventory collect?:** [List managedDevices](https://learn.microsoft.com/en-us/graph/api/intune-devices-manageddevice-list?view=graph-rest-1.0) · [managedDevice resource type - Microsoft Graph v1.0](https://learn.microsoft.com/en-us/graph/api/resources/intune-devices-manageddevice?view=graph-rest-1.0) · [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates)
- **When is a collection complete?:** [Paging Microsoft Graph data in your app](https://learn.microsoft.com/en-us/graph/paging) · [Microsoft Graph throttling guidance](https://learn.microsoft.com/en-us/graph/throttling)
- **Can someone reproduce your numbers?:** [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates) · [managedDevice resource type - Microsoft Graph v1.0](https://learn.microsoft.com/en-us/graph/api/resources/intune-devices-manageddevice?view=graph-rest-1.0)
- **Specify a defensible Graph collection contract:** [List managedDevices](https://learn.microsoft.com/en-us/graph/api/intune-devices-manageddevice-list?view=graph-rest-1.0) · [Microsoft Graph national cloud deployments - Microsoft Graph](https://learn.microsoft.com/en-us/graph/deployments) · [managedDevice resource type - Microsoft Graph v1.0](https://learn.microsoft.com/en-us/graph/api/resources/intune-devices-manageddevice?view=graph-rest-1.0)
- **Recover a throttled inventory without inflating totals:** [Paging Microsoft Graph data in your app](https://learn.microsoft.com/en-us/graph/paging) · [Microsoft Graph throttling guidance](https://learn.microsoft.com/en-us/graph/throttling) · [managedDevice resource type - Microsoft Graph v1.0](https://learn.microsoft.com/en-us/graph/api/resources/intune-devices-manageddevice?view=graph-rest-1.0)
- **Reconcile identity, timing and denominator drift:** [managedDevice resource type - Microsoft Graph v1.0](https://learn.microsoft.com/en-us/graph/api/resources/intune-devices-manageddevice?view=graph-rest-1.0) · [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates)

### M27 — December’s two servicing paths

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Why did December produce two builds? | Verified release facts; adds practical parser test and interpretation. | Yes |
| Did both laptops get the security fix? | Accurate; advances CVE/evidence/exposure distinction. | Yes |
| Which later releases actually installed? | Accurate; adds message-center provenance and precise workflow tests. | Yes |
| Trace December divergence back to October | Accurate; adds eligibility exception due to feature upgrades and baseline catch-up. | Yes |
| Map the December 10 fix across channels | Verified; adds exact standard prerequisites and safe Catalog distinction. | Yes |
| Reconstruct the December 11–18 corrections | Verified dates and article revisions; adds triage specificity. | Yes |

**Documentation supporting new teaching**

- **Why did December produce two builds?:** [December 8, 2026 standard KB5135566](https://support.microsoft.com/en-au/servicing/os/windows-11/2026/12/kb5135566-windows-11-24h2-25h2-26h2-security-update) · [December 8, 2026 hotpatch KB5135659](https://support.microsoft.com/en-gb/servicing/os/hotpatch/windows-11/2026/kb5135659-windows-11-24h2-25h2-26h2-security-update) · [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle)
- **Did both laptops get the security fix?:** [KB5143587 · Security OOB hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143587-windows-11-24h2-25h2-26h2-security-update) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [KB5137282 · .NET Framework for Windows 11 25H2](https://support.microsoft.com/en-us/servicing/dotnetframework/windows-11/25h2/december-8-2026-5137282)
- **Which later releases actually installed?:** [KB5144098 · Startup hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5144098-windows-11-24h2-25h2-26h2-security-update) · [Windows message center](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center) · [KB5143900 · Bluetooth hotpatch](https://support.microsoft.com/en-gb/servicing/os/hotpatch/windows-11/2026/kb5143900-windows-11-24h2-25h2-26h2-security-update) · [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update)
- **Trace December divergence back to October:** [October 13, 2026—KB5127648 (OS Builds 26300.9711, 26200.9711 and 26100.9711)](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/10/kb5127648-windows-11-24h2-25h2-26h2-security-update) · [November 10, 2026 hotpatch KB5132043](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/november-kb5132043-windows-11-24h2-25h2-26h2-security-update) · [December 8, 2026 hotpatch KB5135659](https://support.microsoft.com/en-gb/servicing/os/hotpatch/windows-11/2026/kb5135659-windows-11-24h2-25h2-26h2-security-update) · [Windows hotpatch prerequisites and calendar](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-hotpatch)
- **Map the December 10 fix across channels:** [KB5143587 · Security OOB hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143587-windows-11-24h2-25h2-26h2-security-update) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [Checkpoint cumulative updates and the Microsoft Update Catalog](https://learn.microsoft.com/en-us/windows/deployment/update/catalog-checkpoint-cumulative-updates) · [Update release cycle for Windows clients](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle)
- **Reconstruct the December 11–18 corrections:** [KB5143899 · Bluetooth cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [KB5144098 · Startup hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5144098-windows-11-24h2-25h2-26h2-security-update) · [Windows message center](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center) · [Windows 11, version 25H2 known issues and notifications](https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-25H2)

### M28 — Defend an enterprise rollout

| Lesson | Independent learner verdict | New applied check |
|---|---|---|
| Set the monthly decision rules | Accurate; advances explicit decision and acceptance contract. | Yes |
| Defend your numbers under questioning | Arithmetic checked; adds scope/cached report interpretation. | Yes |
| Deliver and defend a monthly briefing | Accurate; adds conference-grade uncertainty and risk communication. | Yes |
| Precommit the gates for a multinational rollout | Accurate; confirms government capability boundary and test-stratification. | Yes |
| Reconcile 240 devices and quantify uncertainty | Arithmetic verified; adds cohort-causality caveat and bounds. | Yes |
| Defend the hold when conditions change | Accurate; adds specific expedite state and cancellation caveat. | Yes |

**Documentation supporting new teaching**

- **Set the monthly decision rules:** [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan) · [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates)
- **Defend your numbers under questioning:** [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates) · [KB5143587 · Security OOB hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143587-windows-11-24h2-25h2-26h2-security-update) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update) · [KB5137282 · .NET Framework for Windows 11 25H2](https://support.microsoft.com/en-us/servicing/dotnetframework/windows-11/25h2/december-8-2026-5137282)
- **Deliver and defend a monthly briefing:** [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan) · [Windows 11, version 25H2 known issues and notifications](https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-25H2) · [KB5143587 · Security OOB hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143587-windows-11-24h2-25h2-26h2-security-update) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update)
- **Precommit the gates for a multinational rollout:** [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan) · [Windows Autopatch - Frequently Asked Questions (FAQ)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-faq) · [Microsoft Graph national cloud deployments - Microsoft Graph](https://learn.microsoft.com/en-us/graph/deployments)
- **Reconcile 240 devices and quantify uncertainty:** [Reports for Windows Quality Update Policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/monitor-quality-updates) · [KB5143587 · Security OOB hotpatch](https://support.microsoft.com/en-us/servicing/os/hotpatch/windows-11/2026/kb5143587-windows-11-24h2-25h2-26h2-security-update) · [KB5143579 · Security OOB cumulative](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143579-windows-11-24h2-25h2-26h2-security-update)
- **Defend the hold when conditions change:** [Expedite Policies for Windows Quality Updates](https://learn.microsoft.com/en-us/intune/device-updates/windows/configure-expedite-policy) · [Windows 11, version 25H2 known issues and notifications](https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-25H2) · [Create a deployment plan](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan)

## Corrections

- M07.L1: In a hotpatch-enabled policy, optional nonsecurity Windows quality updates are not deployed even if the policy approves them; the nonsecurity update could change the active path. → In a hotpatch-enabled policy, ordinary optional nonsecurity Windows quality updates are not deployed even if the policy approves them; forcing standard nonsecurity quality servicing could change the active path. Exceptional nonsecurity OOB hotpatches follow their own release instructions.
- M07.L3: Two out-of-band days in December → Three out-of-band days in December
- M07.L5: The full baseline periodically brings in broader changes, including improvements omitted from the intervening security-only hotpatches. → The full baseline periodically brings in broader changes, including ordinary nonsecurity improvements omitted from the intervening scheduled security hotpatches; rare nonsecurity OOB hotpatches are an exception.
- M10.L1: A daily intelligence package changes detection knowledge; the scanning engine and antivirus platform have separate monthly servicing cycles. → Intelligence packages released several times a day change detection knowledge; the scanning engine and antivirus platform have separate monthly servicing cycles.
- M11.L1: hardware instance ID, compatible ID → device instance ID, hardware IDs and compatible IDs
- M11.L5: One model returns current version 18, attempted version 19 and status 7 after restart. → One model returns raw ESRT values: current version 18, attempted version 19 and Last Attempt Status 7 after restart.
- M11.L6: A candidate driver is approved for model A in the vendor note. The fleet contains A and B laptops with visually identical docks. Only A has been tested. Vendor evidence for B arrives. Start a separate test instead of assuming A results transfer. → Scenario variation: a vendor now lists model B as compatible, after model A has passed its pilot. What additional B-specific applicability and functional tests are required before expanding? Explain why model A’s result is insufficient.
- M12.L6: review inspection logs for adl.windows.com and settings-win.data.microsoft.com. → review inspection logs for the documented adl.windows.com, settings-win.data.microsoft.com and settings.data.microsoft.com endpoints.
- M12.L6: As of December 18, 2026, two general availability 24H2 PCs run Pro and Enterprise respectively. Neither has an exceptional support arrangement. Add a feature safeguard hold. Route to compatibility review and identify interim risk ownership. → Scenario variation: both GAC 24H2 laptops have a matching safeguard for the intended feature upgrade on December 18, 2026. Neither has an exceptional support arrangement. Which edition has passed standard support and how will you assign remediation and interim risk ownership without bypassing compatibility protections?
- M13.L6: Two records share the name LAB-17. The older identity has no recent management record. The newer ID has an active enrollment. A regional reader cannot see another region. Make both contacts stale. Record current status as unknown and request a fresh managed inventory. → Scenario variation: both LAB-17 records have stale check-ins, and the regional reader cannot see the other campus. What would establish current identity and protection? Label unknown results explicitly and request fresh authorized evidence.
- M14.L6: A commercial design assumes Autopatch orchestration. A second organization confirms its cloud is GCC High. Its Intune feature list is incomplete. Change the cloud to commercial with no license record. Require entitlement and enrollment evidence before approval. → Scenario variation: the service owner now confirms a different organization has a commercial tenant, but cannot confirm its licensing. Is Autopatch deployment authorized? Explain which entitlement, enrollment, feature and reporting requirements still need evidence.
- M15.L6: Pilot has zero days of deferral. Broad has three days. Release is Monday at 10 a.m. local time. One shared laptop belongs to both groups. Move the first scan to Friday. Explain why the actual restart cannot be inferred from Monday’s release alone. → Scenario variation: a laptop assigned to both pilot and broad rings first scans on Friday after a Monday release. Which effective policy, discovery, installation and pending-restart records would you collect before estimating its restart deadline? Explain why publication alone is insufficient.
- M16.L1: If a device already runs a newer release, targeting an older one leaves that device on its newer version. → If a device already runs a newer release, the older feature target policy does not apply to downgrade it; the device continues to run the newer version.
- M16.L6: The pause cannot reverse its existing installation. → The pause cannot reverse its completed installation, although Microsoft documents it can stop an active installation.
- M17.L6: Selecting that date leaves room for a newer applicable cumulative update to satisfy the intended correction. → Selecting that date allows a newer applicable cumulative update to satisfy the intended correction when it includes and surpasses the target and the relevant deferral does not block it.
- M18.L3: A pause can limit further exposure while staff investigate. → A pause can limit further exposure as devices receive the instruction; already scheduled work can still complete before the pause is applied.
- M19.L1: Never subtract stale or unmatched machines from the original roster to manufacture a compliance percentage. → Never silently subtract stale or unmatched machines from the approved target roster. Label any separately authorized scope change, and distinguish an observed OS-build measure from security-objective coverage.
- M20.L4: Reserve failure labels for an explicit error or a defined timeout. → Reserve installation-failure labels for evidence of an actual failed installation; report timeout, pending restart, unknown freshness and failed observation as distinct operational outcomes unless the preapproved decision rule explicitly defines otherwise.
- M24.L1: For KB5143899, the article lists optional Windows Update and Catalog availability and says the changes are delivered to Windows Update for Business customers with the next security update. → For KB5143899, the article lists optional Windows Update and Catalog availability; the ordinary Windows Update for Business channel receives the changes with the next security update and WSUS can import this update manually rather than synchronize it automatically. The December 16, 2026 change-log entry clarified Windows Update availability and WSUS manual import.
- M24.L4: The December 11 nonsecurity release KB5143899 addressed Bluetooth calling. Its article described optional Windows Update availability and a Catalog route. The Windows Update for Business entry directed those customers to the next security update for the changes. An administrator who promised identical automatic delivery for both packages would have overlooked the channel distinction. → The December 11 nonsecurity release KB5143899 addressed Bluetooth calling. Its article described optional Windows Update availability and a Catalog route. The ordinary Windows Update for Business entry directed those customers to the next security update for the changes; WSUS does not synchronize this release automatically, but administrators can import it manually from the Catalog. The December 16 article revision clarified these entries. An administrator who promised identical automatic delivery for both packages would have overlooked the channel distinction.
