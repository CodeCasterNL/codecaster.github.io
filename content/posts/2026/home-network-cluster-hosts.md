---
title: Presenting my cluster
date: '2026-12-12T13:37:00+01:00'
draft: true
description: Recycling is an art.
tags: [Home Network, Proxmox]
---

In this post I'll show my home network setup, or at least the host side of things. A brief list:

| Name      | Task                            | Brand&type                    | Specs
|-----------|---------------------------------|-------------------------------|-------
| Proxmox01 | Workhorse, shared storage       | Minisforum NAD9               | i9-12900H, 32 GB DDR4, 512 GB NVMe, 2x250GB SATA-SSD
| Proxmox02 | Fileserver                      | Fractal Design Node 804       | Asus Prime N100I-D D4, 16 GB DDR4, 1 TB NVMe, 3x8TB SATA-HDD
| Proxmox03 | Quorum, temp migration target   | Intel NUC5CPYH                | Celeron N3050, 4 GB DDR3, 40 GB SATA-SSD
| PBS01     | Proxmox Backup Server           | Lenovo ThinkCentre M70q Gen 3 | i7-12700T, 32 GB DDR4, 256 GB NVMe, 5 TB SATA-HDD

As you see I'm not one to pretend to care for mythology or history; my host names are practical and incremental. Most machines have been acquired a while ago and gotten repurposed as time went by; only Proxmox02 was purposely rebuilt for its task. 

## Proxmox01

This one was once intended as a workstation, but the delivery kept being delayed. It ended up as an overpriced media player. 

## Proxmox02

The case can house 8 HDDs, currently has 3 of 8 TB. The mini-ITX board hosts an N100.

## Proxmox03

Very old media player. Basically only functions as third voter, tie-breaker, quorum node.

## PBS01

Proxmox Backup Server. Contains a 5 TB 2.5" SATA-HDD, too thick to fit the regular bracket, so I got a custom 3D-printed one.  