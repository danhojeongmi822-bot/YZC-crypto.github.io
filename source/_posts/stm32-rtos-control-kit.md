---
title: STM32 RTOS Control Kit：把嵌入式控制组件做成可测试的模块
description: 一套可在主机上测试纯 C 控制算法的 STM32F407 / FreeRTOS 组件。
date: 2026-12-06 20:20:00
updated: 2026-12-06 20:20:00
categories:
  - 嵌入式
tags:
  - STM32
  - FreeRTOS
  - CMake
  - 控制算法
cover: false
---

这是一个从 STM32F407 / FreeRTOS 机器人固件中拆出的通用嵌入式组件仓库，重点是把板级外设、共享状态和纯 C 算法分开。

仓库包含 UART Receive-to-IDLE DMA 接收分发、FreeRTOS 信号量协调发送、硬件时基与 PWM 封装，以及 PID、线性斜坡、CRC-8/CRC-16 等算法。算法部分可以在主机上通过 CMake/CTest 回归测试，不依赖开发板。

主机测试覆盖 PID、斜坡和 CRC 算法。BSP 与共享状态代码仍需目标工程提供 STM32 HAL、CMSIS 和 FreeRTOS，仓库也不包含完整板级固件。

项目地址：[stm32-rtos-control-kit](https://github.com/danhojeongmi822-bot/stm32-rtos-control-kit)
