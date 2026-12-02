# Port verification table

| Interface | Public model evidence | What the project still needs |
|---|---|---|
| RT-D10R RS485 / RS422 / CAN | Not established by the current product page | Written exact configuration, driver/API and verified pinout before selecting this model for the bus |
| RT-P21R RS232 | Two DB9 RS232 ports listed as standard | Pinout, cable, OS driver, baud/parity/stop bits and application access |
| RT-P21R RS485 | Optional switch to one RS485 plus one RS232 | Confirm ordered variant; termination, bias, half/full duplex and protocol |
| RS422 | Not established for these two pages | Exact model and transceiver, direction and grounding |
| CAN / CAN FD | Not established for these two pages | Controller/transceiver, isolation, CAN vs CAN FD, bitrate and protocol specification |

RS232, RS485, RS422 and CAN describe different electrical/communication interfaces.
Matching connector shells do not make them interchangeable. Do not infer Modbus,
J1939 or a Linux SocketCAN driver from the presence of a port.

Have the responsible engineer approve a labelled pinout, connector orientation,
voltage/reference, shielding, isolation and termination before connecting equipment.
Perform initial tests on an isolated bench fixture; this guide supplies no production
wiring pin numbers or bus commands. For outdoor use, assess glare, temperature and
the installed enclosure separately; brightness alone is not a sunlight acceptance test.

Sources: [RT-D10R](https://www.aidcgo.com/products/rt-d10r-10-1-inch-android-industrial-panel-pc/) and [RT-P21R](https://www.aidcgo.com/products/rt-p21r-21-5-inch-android-industrial-panel-pc/).
