# Managed kiosk and startup

Use a properly enrolled fully managed test device and an approved device policy
controller (DPC/EMM). The management policy must allowlist the kiosk package for
lock task mode. Ordinary screen pinning can be exited by the user and is not the
same acceptance condition. Check the exact Android image supports the chosen
management path; Android version alone does not establish enrolment compatibility.

For startup, agree on a managed HOME/launcher configuration with the DPC. Do not
assume a BOOT_COMPLETED receiver can unconditionally launch a foreground activity.
Test a cold boot, locked boot, app update, application crash and offline boot on
the delivered image. The desired operator screen, time to readiness and authorized
maintenance exit must be specified before deployment.

Use a spare sample and a documented recovery path. Verify peripherals after reboot,
including runtime permissions. A kiosk shell cannot fix a missing serial driver.
Retain the management configuration and recovery instructions privately.

Reference: [Android lock task mode](https://developer.android.com/work/dpc/dedicated-devices/lock-task-mode).
