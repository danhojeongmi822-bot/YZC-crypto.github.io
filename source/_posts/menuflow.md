---
title: MenuFlow：基于安路 FPGA 的动态售罄菜单显示终端
description: 基于安路 FPGA 的菜单显示终端，支持实时售罄标记、HDMI 输出和促销音频。
date: 2026-12-06 20:25:00
updated: 2026-12-06 20:25:00
categories:
  - FPGA
tags:
  - FPGA
  - HDMI
  - SDRAM
  - 音频
cover: false
---

MenuFlow 是一个面向餐饮门店菜单与促销屏场景的 FPGA 项目。它将菜单背景与商品状态分开，图片从 TF 卡读取，店员通过板上按键管理商品，FPGA 实时叠加中文售罄标记和选中框。

项目支持 640×480 HDMI 输出、四 Bank SDRAM 帧缓存、菜单翻页与自动轮播、淡入淡出和 Wipe 转场、滚动字幕，以及 TF 卡裸 PCM 音频播放。同时，音频播放还配有实时波形与峰值条显示。

售罄状态保存在运行时寄存器，复位或掉电后恢复默认在售。商品状态变化时，系统直接更新显示图层，无需重写菜单图片。

项目地址：[MenuFlow](https://github.com/danhojeongmi822-bot/MenuFlow)
