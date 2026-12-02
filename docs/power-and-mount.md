# 12 V / 24 V power and mechanical acceptance

RT-D10R lists **12 V input**, not direct 24 V input. The requirement to review a 12/24 V installation does not enlarge the device rating. Specify an approved converter when necessary and check its complete input/output envelope with the selected load.

| Check | Record before connection | Evidence required |
|---|---|---|
| Supply | Nominal, measured limits, polarity, protection and ground reference | Approved harness and converter specification |
| Boot | Cold start, brief outage, repeated restart and offline startup | Intended kiosk screen and restored peripheral state |
| Mechanics | Overall envelope, exact revision, cut-out, gasket, rear clearance | Approved drawing and sample fit; overall dimensions are not cut-out dimensions |
| Display | Glare at installed angle with actual app and cover glass | Readable task under intended daylight; 700 nits alone is not acceptance |
| Protection | IP65 front face versus rear housing and connectors | Installed assembly assessment, no all-sided claim |

Serial and CAN paths must be separately identified. RT-D10R's public catalogue does not establish RS485, RS422 or CAN. An RS485 option on another model cannot be transferred to this one. Test any qualified adapter for electrical isolation, driver access and application recovery.

[Public HMI scenario](https://www.aidcgo.com/solutions/sunlight-android-hmi-rs485-ble-kiosk/?utm_source=github&utm_medium=referral) and [RT-D10R specification](https://www.aidcgo.com/products/rt-d10r-10-1-inch-android-industrial-panel-pc/?utm_source=github&utm_medium=referral).
