---
title: "Understanding Fourier Series"
description: "A short summary shown on the article list."
pubDate: 2026-11-28
category: "Notes"
tags: ["Mathematics", "Engineering"]
draft: false
---

I don't understand Fourier series.

其实我并不理解傅里叶级数。

## Fourier series

$$
f(x) \sim \frac{a_0}{2}+\sum_{n=1}^{\infty}\left(
a_n\cos\frac{n\pi x}{L}+b_n\sin\frac{n\pi x}{L}
\right)
$$

$$
a_n=\frac{1}{L}\int_{-L}^{L}f(x)\cos\frac{n\pi x}{L}\,\mathrm{d}x,
\qquad n=0,1,2,\dots
$$

$$
b_n=\frac{1}{L}\int_{-L}^{L}f(x)\sin\frac{n\pi x}{L}\,\mathrm{d}x,
\qquad n=1,2,\dots
$$