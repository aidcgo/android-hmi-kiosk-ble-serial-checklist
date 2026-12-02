# BLE GATT acceptance checklist

Bluetooth 5.0 in a catalogue is not proof of a particular service or characteristic.

| Check | Record on the exact sample |
|---|---|
| Roles | Android central/client and peripheral server, or the actual alternative |
| Permissions | For Android 12+ targets, runtime BLUETOOTH_SCAN and BLUETOOTH_CONNECT as used; ADVERTISE only if advertising |
| Discovery | Device identity rule; required service and characteristic UUIDs |
| Access | Read/write/notify properties; pairing/bonding and security requirements |
| Notifications | Correct characteristic and client configuration descriptor, where present |
| Payload | Frame format, encoding, units, sequence number and error handling |
| Transfer | Negotiated MTU and actual payload fragmentation; do not assume a fixed MTU |
| Lifecycle | Disconnect, peripheral power loss, Android sleep and process restart |
| Reliability | Agreed timeout, retry ceiling, duplicate rejection and stale-data behavior |

Use `neverForLocation` only when the app genuinely never derives location from scans;
Android documents that this assertion can filter some beacons. Permission denial must
leave the app usable with a clear disconnected state. Keep one in-flight operation
per connection in the application design and wait for its callback before the next.
Validate values before committing them to a business record.

References: [Bluetooth permissions](https://developer.android.com/develop/connectivity/bluetooth/bt-permissions)
and [GATT data transfer](https://developer.android.com/develop/connectivity/bluetooth/ble/transfer-ble-data).
