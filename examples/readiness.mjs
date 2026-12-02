export function readiness(c) {
  return {
    kiosk: c?.management?.enrolment_verified === true && c?.management?.lock_task_allowed === true && c?.management?.boot_recovery_verified === true,
    ble: Boolean(c?.ble?.service_uuid && c?.ble?.characteristic_uuid && c?.ble?.payload_spec) && c?.ble?.permissions_verified === true && c?.ble?.reconnect_verified === true,
    serial: Boolean(c?.serial?.interface && c?.serial?.protocol) && c?.serial?.pinout_verified === true && c?.serial?.driver_verified === true
  };
}
