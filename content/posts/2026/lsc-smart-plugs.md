---
title: LSC Smart Plugs sold by Action
date: '2026-12-11T13:37:00+01:00'
draft: false
description: ET no phone home.
tags: [ESPHome, Smart Home]
---

Bought a [€ 6,49 plug at the Action](https://www.action.com/nl-nl/p/3202087/lsc-smart-connect-slimme-stekker/), flashed it with ESPHome. They're € 4,99 this week, might buy some more.

![The box](../../../images/2026/lsc-smart-plugs/product-info-box.webp) ![The plug](../../../images/2026/lsc-smart-plugs/product-info-plug.webp)

This 3202087 v2 is not exploitable through tuya-cloudcutter, so it can only be physically flashed. Heat up the soldering iron... Opening it up doesn't take much effort. It's a BK7238 chip.

![The plug, opened](../../../images/2026/lsc-smart-plugs/opened.jpg)

![My flashing setup](../../../images/2026/lsc-smart-plugs/flashing.jpg)

Getting the chip info using [LibreTiny's ltchiptool](https://github.com/libretiny-eu/ltchiptool/):

![ltchiptool chip info](../../../images/2026/lsc-smart-plugs/ltchiptool-output.png)

Finally, built and flashed ESPHome:

![ESPHome screenshot](../../../images/2026/lsc-smart-plugs/esphome.png)

The YAML for building the firmware:

```yaml
substitutions:
  device_name: slimmestekker-lsc
  device_description: "LSC Smart Connect plug (Tuya, BK7238, BL0937 power monitoring), flashed with ESPHome LibreTiny"

esphome:
  name: ${device_name}
  comment: "${device_description}"
  name_add_mac_suffix: true

bk72xx:
  board: generic-bk7238-tuya

logger:
  # UART1 TX shares P11 with the status LED.
  baud_rate: 0

web_server:
  port: 80
  auth:
    type: digest
    username: !secret web_username
    password: !secret web_password

captive_portal:

mdns:

api:
  encryption:
    key: !secret api_encryption_key
  # Don't reboot when Home Assistant doesn't connect.
  reboot_timeout: 0s

ota:
  - platform: esphome
    password: !secret ota_password

safe_mode:
  reboot_timeout: 5min
  num_attempts: 10

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password
  fast_connect: true # Hidden SSID
  ap:
    ssid: "${device_name}_AP"
    password: !secret wifi_ap_password
    ap_timeout: 60s

button:
  - platform: restart
    name: Restart

debug:
  update_interval: 30s

text_sensor:
  - platform: debug
    reset_reason:
      name: Reset Reason
  - platform: libretiny
    version:
      name: LibreTiny Version

sensor:
  - platform: uptime
    name: Uptime
  - platform: hlw8012
    model: BL0937
    cf_pin:
      number: P6
      inverted: true
    cf1_pin:
      number: P8
      inverted: true
    sel_pin:
      number: P1
      inverted: true
    current:
      name: BL0937 Current
    voltage:
      name: BL0937 Voltage
    power:
      name: BL0937 Power
    energy:
      name: BL0937 Energy
    voltage_divider: 811.55
    current_resistor: 0.00105078 ohm
    update_interval: 5s

binary_sensor:
  - platform: gpio
    id: binary_switch_1
    pin:
      number: P26
      inverted: true
      mode: INPUT_PULLUP
    on_press:
      then:
        - switch.toggle: switch_1

switch:
  - platform: gpio
    id: switch_1
    name: Relay 1
    pin: P24
    on_turn_on:
      - output.turn_on: relay_led
    on_turn_off:
      - output.turn_off: relay_led

output:
  - platform: gpio
    id: relay_led
    pin:
      number: P9
      inverted: true

status_led:
  pin:
    number: P11
    inverted: true
```