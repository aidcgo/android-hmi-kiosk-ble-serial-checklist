# Android HMI: kiosk, BLE and serial acceptance

AIDC GO (https://www.aidcgo.com/) — Shenzhen MobileX Technology Co., Ltd. (Founded 2011)

Use this guide to define a fixed-workstation sample trial. The
[RT-D10R](https://www.aidcgo.com/products/rt-d10r-10-1-inch-android-industrial-panel-pc/) lists Android 12, a 10.1-inch 700-nit display,
Rockchip RK3568 and front-panel IP65. These are catalogue specifications; they do
not establish a BLE profile, Android Enterprise certification, full-device IP65,
RS485, RS422 or CAN capability. Serial bus types must be verified per model and option.

For a fixed kiosk, compare screen size, operating system and interfaces in the [industrial panel PC selection center](https://www.aidcgo.com/products/industrial-panel-pcs/). Use the [six-page Industrial Panel PC Selection Guide (PDF)](https://www.aidcgo.com/wp-content/themes/aidcgo-blocks/assets/AIDC-GO-Industrial-Panel-PC-Selection-Guide-2026.pdf) to plan the enclosure, power and peripheral checks for your sample.

## Workflow

1. Define [managed kiosk and boot recovery](docs/kiosk.md).
2. Run the [BLE GATT acceptance checklist](docs/ble-gatt.md).
3. Complete the [port verification table](docs/serial-interfaces.md).
4. Use the [configuration template](config/hmi.example.json) and
   [sample acceptance record](docs/acceptance-record.md).

```mermaid
flowchart LR
  A[Customer management policy] --> B[Managed home and kiosk app]
  B --> C[Validated application records]
  D[Confirmed BLE peripheral] --> E[GATT adapter]
  F[Confirmed serial interface] --> G[Model-specific driver]
  E --> C
  G --> C
```

`npm test` and `npm run demo` exercise an offline readiness check. They do not
provision a device or prove hardware compatibility. No Android APK or vendor SDK is included.

[RT-D10R product](https://www.aidcgo.com/products/rt-d10r-10-1-inch-android-industrial-panel-pc/) · [Integration support](https://www.aidcgo.com/integration-support/)
· [RT-P21R serial configuration reference](https://www.aidcgo.com/products/rt-p21r-21-5-inch-android-industrial-panel-pc/)

The linked HMI solution page was verified publicly accessible on 2026-12-03.

## RT-D10R enclosure and port reference

[![RT-D10R front reader area, enclosure dimensions and bottom-edge ports](assets/rt-d10r-enclosure-io.webp)](assets/rt-d10r-enclosure-io.svg)

Use the bottom-edge view to identify the two USB groups, RJ45 and Phoenix terminal before matching the sample to its cable list. Confirm terminal assignments from the project documentation. Open the drawing for the vector version.

[RT-D10R product drawings and specifications](https://www.aidcgo.com/products/rt-d10r-10-1-inch-android-industrial-panel-pc/#engineering-drawings-title)

These engineering reference drawings were reconstructed from public product specifications. For machining dimensions and pin assignments, obtain the project-specific drawings.

## Public engineering references

- [Scenario and acceptance scope](https://www.aidcgo.com/solutions/sunlight-android-hmi-rs485-ble-kiosk/?utm_source=github&utm_medium=referral)
- [Model specification](https://www.aidcgo.com/products/rt-d10r-10-1-inch-android-industrial-panel-pc/?utm_source=github&utm_medium=referral)
- [Integration support and SDK requests](https://www.aidcgo.com/integration-support/?utm_source=github&utm_medium=referral)
- [Project records and engineering reference architectures](https://www.aidcgo.com/case-studies/?utm_source=github&utm_medium=referral)

The project archive separates historical project records from engineering references. These examples are prospective acceptance procedures, not evidence that this repository was tested in a customer installation.

Prepared with AI assistance from the linked public specifications and primary documentation. Hardware results must be entered by the responsible engineer; no field measurements are fabricated.

## Check the station handoff

The [garment conveyor station procedure](https://www.aidcgo.com/solutions/garment-overhead-conveyor-station-hmi/) checks hanger identity and duplicate counts during offline replay. The [non-food-contact lot and weighing station procedure](https://www.aidcgo.com/solutions/meat-processing-lot-traceability-station/) pairs an external scale reading with a lot identifier and checks recovery after a disconnect.

## Deutsch (DACH) · RT-D10R am Montageplatz

Use the RT-D10R sections for an Android workstation trial. Check mounting on the sample and verify version control and order posting in the application.

- [Schaltschranköffnung, Frontdichtung und Kabelweg am Muster prüfen](https://www.aidcgo.com/de/resources/panel-pc-schaltschrankausschnitt-frontdichtung/)
- [Zwei Versionen einer digitalen Arbeitsanweisung an zwei Stationen testen](https://www.aidcgo.com/de/resources/digitale-arbeitsanweisung-versionswechsel-esop/)
- [Nach dem Auftragswechsel die erste Buchung im MES abgleichen](https://www.aidcgo.com/de/resources/mes-terminal-auftragswechsel-erstteil-quittung/)

## Français · Montage et essais d’un poste opérateur partagé

Pour évaluer le RT-D10R sous Android, utilisez le plan de la variante envisagée. Vérifiez ensuite dans l’application les règles de déclaration et les droits de chaque rôle.

- [Tester la découpe, le joint en face avant et le dégagement des connecteurs dans l’armoire](https://www.aidcgo.com/fr/resources/panel-pc-encastrable-ip65-face-avant-decoupe-armoire/)
- [Dans le MES, rattacher la première pièce au bon ordre malgré une confirmation tardive](https://www.aidcgo.com/fr/resources/terminal-mes-premiere-piece-apres-changement-ordre/)
- [Retirer une instruction de travail et vérifier les droits de validation sur deux postes après reconnexion](https://www.aidcgo.com/fr/resources/instructions-travail-numeriques-retrait-version-poste/)
