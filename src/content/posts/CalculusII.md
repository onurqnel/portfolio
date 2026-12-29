---
title: Calculus II
author: Onur Onel
description: "Introduction to Calculus II"
---

## Improper Integrals

An integral is **improper** if one of its bounds is infinite, or if the function is not defined somewhere on the interval. Replace the problem point with $t$ and take a **limit**:

$$
\int_{a}^{\infty} f(x) \, dx = \lim_{t \to \infty} \int_{a}^{t} f(x) \, dx
$$

- If the limit is a **finite number**, the integral is **convergent**.
- If the limit is infinite or does not exist, the integral is **divergent**.

> **Note:** If both bounds are infinite, choose one point between them and split the integral. Both pieces must converge.

**Example 1:**

$$
\int_{-\infty}^{\infty} \frac{1}{1+x^2} \, dx
$$

Split the integral at $0$:

$$
\lim_{t \to -\infty} \Big[ \arctan(x) \Big]_{t}^{0} = 0 - \left(-\frac{\pi}{2}\right) = \frac{\pi}{2}
$$

$$
\lim_{t \to \infty} \Big[ \arctan(x) \Big]_{0}^{t} = \frac{\pi}{2} - 0 = \frac{\pi}{2}
$$

$$
\frac{\pi}{2} + \frac{\pi}{2} = \pi
$$

Therefore the integral is **convergent**.

**Example 2:**

$$
\int_{-\infty}^{\infty} x e^{-x^2} \, dx
$$

Let $u = -x^2$, so $x \, dx = -\frac{1}{2} \, du$:

$$
\lim_{t \to -\infty} \left[ -\frac{1}{2} e^{-x^2} \right]_{t}^{0} = -\frac{1}{2}(1 - 0) = -\frac{1}{2}
$$

$$
\lim_{t \to \infty} \left[ -\frac{1}{2} e^{-x^2} \right]_{0}^{t} = -\frac{1}{2}(0 - 1) = \frac{1}{2}
$$

$$
-\frac{1}{2} + \frac{1}{2} = 0
$$

Therefore the integral is **convergent**.

**Example 3:**

$$
\int_{5}^{\infty} \frac{x}{x^2+666} \, dx
$$

Let $u = x^2 + 666$, so $x \, dx = \frac{1}{2} \, du$:

$$
\lim_{t \to \infty} \left[ \frac{1}{2} \ln(x^2+666) \right]_{5}^{t} = \infty
$$

Therefore the integral is **divergent**.

**Example 4:**

$$
\int_{0}^{1} \ln(x) \, dx
$$

$\ln(x)$ is continuous only on $(0, 1]$. Integrate by parts with $u = \ln(x)$ and $dv = dx$:

$$
\lim_{t \to 0^+} \Big[ x\ln(x) - x \Big]_{t}^{1} = \lim_{t \to 0^+} \Big( -1 - t\ln(t) + t \Big)
$$

Use **L'Hôpital's Rule** on $t\ln(t)$:

$$
\lim_{t \to 0^+} \frac{\ln(t)}{t^{-1}} = \lim_{t \to 0^+} \frac{t^{-1}}{-t^{-2}} = \lim_{t \to 0^+} (-t) = 0
$$

The integral equals $-1 - 0 + 0 = -1$, so it is **convergent**.

**Example 5:**

$$
\int_{0}^{1} \frac{\ln(x)}{x} \, dx
$$

Let $u = \ln(x)$, so $du = \frac{1}{x} \, dx$:

$$
\lim_{t \to 0^+} \left[ \frac{(\ln x)^2}{2} \right]_{t}^{1} = 0 - \lim_{t \to 0^+} \frac{(\ln t)^2}{2} = -\infty
$$

Therefore the integral is **divergent**.

**Example 6:**

$$
\int_{1}^{e} \frac{3}{x\sqrt{\ln(x)}} \, dx
$$

The function is not defined at $x = 1$ because $\ln(1) = 0$. Let $u = \ln(x)$:

$$
\lim_{t \to 1^+} \Big[ 6\sqrt{\ln(x)} \Big]_{t}^{e} = 6\sqrt{1} - 6\sqrt{0} = 6
$$

Therefore the integral is **convergent**.

**Example 7:**

$$
\int_{0}^{7} \frac{x+2}{(7-x)^{1/4}} \, dx
$$

Let $u = 7 - x$, so $x + 2 = 9 - u$ and $dx = -du$. The bounds $x = 0$ and $x = 7$ become $u = 7$ and $u = 0$:

$$
\int_{0}^{7} \frac{9-u}{u^{1/4}} \, du = \int_{0}^{7} \left( 9u^{-1/4} - u^{3/4} \right) du
$$

$$
\lim_{t \to 0^+} \left[ 12u^{3/4} - \frac{4}{7}u^{7/4} \right]_{t}^{7} = 12 \cdot 7^{3/4} - 4 \cdot 7^{3/4} = 8 \cdot 7^{3/4}
$$

Therefore the integral is **convergent**.

**Example 8:**

$$
\int_{-\infty}^{\infty} \frac{1}{9x^2+25} \, dx
$$

Use this formula with $u = 3x$ and $a = 5$:

$$
\int \frac{1}{u^2+a^2} \, du = \frac{1}{a} \arctan\left(\frac{u}{a}\right)
$$

$$
\lim_{t \to \infty} \left[ \frac{1}{15}\arctan\left(\frac{3x}{5}\right) \right]_{0}^{t} = \frac{1}{15} \cdot \frac{\pi}{2} = \frac{\pi}{30}
$$

The left side gives the same value:

$$
\frac{\pi}{30} + \frac{\pi}{30} = \frac{\pi}{15}
$$

Therefore the integral is **convergent**.

**Example 9:**

$$
\int_{0}^{1} \frac{\ln(x)}{x^{2/3}} \, dx
$$

Integrate by parts with $u = \ln(x)$ and $dv = x^{-2/3} \, dx$, so $v = 3x^{1/3}$:

$$
\lim_{t \to 0^+} \Big[ 3x^{1/3}\ln(x) - 9x^{1/3} \Big]_{t}^{1} = (0 - 9) - 0 = -9
$$

Therefore the integral is **convergent**.

**Example 10:**

$$
\int_{0}^{2} \frac{e^x}{e^x-1} \, dx
$$

Let $u = e^x - 1$, so $du = e^x \, dx$:

$$
\lim_{t \to 0^+} \Big[ \ln(e^x-1) \Big]_{t}^{2} = \ln(e^2-1) - (-\infty) = \infty
$$

Therefore the integral is **divergent**.

---

## Comparison Test for Integrals

Used to decide if an integral converges without computing it. Suppose $0 \leq f(x) \leq g(x)$ for all $x \geq a$:

- If the **larger** integral $\int_{a}^{\infty} g(x) \, dx$ converges, the smaller one $\int_{a}^{\infty} f(x) \, dx$ also **converges**.
- If the **smaller** integral $\int_{a}^{\infty} f(x) \, dx$ diverges, the larger one $\int_{a}^{\infty} g(x) \, dx$ also **diverges**.

These integrals are useful to compare with:

$$
\int_{1}^{\infty} \frac{1}{x^p} \, dx \quad
\begin{cases}
\text{convergent}, & p > 1 \\[6pt]
\text{divergent}, & p \leq 1
\end{cases}
$$

$$
\int_{0}^{1} \frac{1}{x^p} \, dx \quad
\begin{cases}
\text{convergent}, & p < 1 \\[6pt]
\text{divergent}, & p \geq 1
\end{cases}
$$

$$
\int_{0}^{\infty} e^{-ax} \, dx \quad
\begin{cases}
\text{convergent}, & a > 0 \\[6pt]
\text{divergent}, & a \leq 0
\end{cases}
$$

**Example 1:**

$$
\int_{1}^{\infty} \frac{1}{x^5+6x+8} \, dx
$$

The strongest term in the denominator is $x^5$:

$$
0 < \frac{1}{x^5+6x+8} \leq \frac{1}{x^5}
$$

Since $p = 5 > 1$, the larger integral converges. Therefore the integral is **convergent**.

**Example 2:**

$$
\int_{2}^{\infty} \frac{\cos(3x)+7}{x^4+x^8} \, dx
$$

Since $\cos(3x) \leq 1$:

$$
0 \leq \frac{\cos(3x)+7}{x^4+x^8} \leq \frac{8}{x^8}
$$

$$
\int_{2}^{\infty} \frac{8}{x^8} \, dx = \lim_{t \to \infty} \left[ -\frac{8}{7x^7} \right]_{2}^{t} = 0 + \frac{8}{896} = \frac{1}{112}
$$

Therefore the integral is **convergent**, and its value is at most $\frac{1}{112}$.

**Example 3:**

$$
\int_{0}^{\infty} \frac{\cos(x)+7+\sqrt{x}}{x^5+3\sqrt{x}} \, dx
$$

Call the function $f(x)$ and break the integral into two pieces:

$$
\int_{0}^{\infty} f(x) \, dx = \int_{0}^{1} f(x) \, dx + \int_{1}^{\infty} f(x) \, dx
$$

Both $x^5$ and $3\sqrt{x}$ are smaller than $x^5 + 3\sqrt{x}$. Dividing by a smaller number gives a larger fraction:

$$
f(x) \leq \frac{8+\sqrt{x}}{3\sqrt{x}} \quad \text{and} \quad f(x) \leq \frac{8+\sqrt{x}}{x^5}
$$

On $(0, 1]$ we have $\sqrt{x} \leq 1$, so use the first one:

$$
\int_{0}^{1} f(x) \, dx \leq \int_{0}^{1} \frac{9}{3\sqrt{x}} \, dx = \Big[ 6\sqrt{x} \Big]_{0}^{1} = 6
$$

On $[1, \infty)$ use the second one:

$$
\int_{1}^{\infty} f(x) \, dx \leq \int_{1}^{\infty} \frac{8+\sqrt{x}}{x^5} \, dx = 2 + \frac{2}{7} = \frac{16}{7}
$$

$$
0 \leq \int_{0}^{\infty} f(x) \, dx \leq 6 + \frac{16}{7} < \infty
$$

Therefore the integral is **convergent**.

### More Examples

1. For large $x$ this function behaves like $\frac{1}{x}$, and it is always larger than $\frac{1}{x}$. Therefore it is **divergent**:

$$
\int_{1}^{\infty} \frac{x+1}{\sqrt{x^4-x}} \, dx, \quad \frac{x+1}{\sqrt{x^4-x}} \geq \frac{x}{\sqrt{x^4}} = \frac{1}{x}
$$

2. The denominator is zero at $x = 2$, which is inside the interval. Therefore it is **divergent**:

$$
\int_{-1}^{5} \frac{3x+6}{x^2+2x-8} \, dx = \int_{-1}^{5} \left( \frac{1}{x+4} + \frac{2}{x-2} \right) dx
$$

$$
\lim_{t \to 2^-} \Big[ 2\ln|x-2| \Big]_{-1}^{t} = -\infty
$$

3. Since $\cos(x) \leq 1$ and $p = 2 > 1$, it is **convergent**:

$$
\int_{1}^{\infty} \frac{7+3\cos(x)}{2+5x^2} \, dx, \quad 0 \leq \frac{7+3\cos(x)}{2+5x^2} \leq \frac{10}{5x^2} = \frac{2}{x^2}
$$

4. Near $0$ the term $16x^{1/2}$ is the strongest. Since $p = \frac{1}{4} < 1$, it is **convergent**:

$$
\int_{0}^{1} \frac{1}{\sqrt{25x^7+16x^{1/2}}} \, dx \leq \int_{0}^{1} \frac{1}{4x^{1/4}} \, dx = \frac{1}{3}
$$

---

## Area Between Curves

Find where the curves meet, then integrate the difference:

$$
A = \int_{a}^{b} (\text{top} - \text{bottom}) \, dx \quad \text{or} \quad A = \int_{c}^{d} (\text{right} - \text{left}) \, dy
$$

> **Note:** Area is never negative. If the answer is negative, the order of the curves is reversed.

**Example 1:** Find the area bounded by $y = 1 - x^2$ and $y = 3x^2$.

$$
1 - x^2 = 3x^2 \quad \Rightarrow \quad x^2 = \frac{1}{4} \quad \Rightarrow \quad x = \pm\frac{1}{2}
$$

$$
A = \int_{-1/2}^{1/2} (1 - x^2 - 3x^2) \, dx = \left[ x - \frac{4x^3}{3} \right]_{-1/2}^{1/2} = \frac{2}{3}
$$

**Example 2:** Find the area bounded by $y = x$ and $y^2 = x + 2$.

Write both curves as $x$ in terms of $y$:

$$
y^2 - 2 = y \quad \Rightarrow \quad (y-2)(y+1) = 0 \quad \Rightarrow \quad y = 2, \ y = -1
$$

The line $x = y$ is on the right and $x = y^2 - 2$ is on the left:

$$
A = \int_{-1}^{2} (y - y^2 + 2) \, dy = \left[ \frac{y^2}{2} - \frac{y^3}{3} + 2y \right]_{-1}^{2} = \frac{9}{2}
$$

**Example 3:** Find the area bounded by $y = 2x$, $y = 4x$ and $y = \frac{3}{x} + 1$ for $x \geq 0$, $y \geq 0$.

$$
4x = \frac{3}{x} + 1 \quad \Rightarrow \quad 4x^2 - x - 3 = 0 \quad \Rightarrow \quad x = 1
$$

$$
2x = \frac{3}{x} + 1 \quad \Rightarrow \quad 2x^2 - x - 3 = 0 \quad \Rightarrow \quad x = \frac{3}{2}
$$

The top curve changes at $x = 1$, so split the integral:

$$
A = \int_{0}^{1} (4x - 2x) \, dx + \int_{1}^{3/2} \left( \frac{3}{x} + 1 - 2x \right) dx
$$

$$
= 1 + \Big[ 3\ln(x) + x - x^2 \Big]_{1}^{3/2} = \frac{1}{4} + 3\ln\left(\frac{3}{2}\right) \approx 1.466
$$

**Example 4:** Find the area bounded by $x = 12y^2$ and $x + 6y = 18$.

$$
12y^2 = 18 - 6y \quad \Rightarrow \quad 2y^2 + y - 3 = 0 \quad \Rightarrow \quad y = -\frac{3}{2}, \ y = 1
$$

The curves meet at $\left(27, -\frac{3}{2}\right)$ and $(12, 1)$:

$$
A = \int_{-3/2}^{1} (18 - 6y - 12y^2) \, dy = \Big[ 18y - 3y^2 - 4y^3 \Big]_{-3/2}^{1} = \frac{125}{4}
$$

---

## Volumes

A **solid of revolution** is made by rotating a region around a line. Cut $[a, b]$ into $n$ subintervals of equal length $\Delta x = \frac{b-a}{n}$, pick a sample point $x_i^{\ast}$ in each one, add the volumes of the slices and take the limit:

$$
V = \lim_{n \to \infty} \sum_{i=1}^{n} A(x_i^{\ast}) \ \Delta x = \int_{a}^{b} A(x) \, dx
$$

<img src="/AppendixCalculusII/1.svg" alt="Three diagrams: a disk slice of radius r, a washer slice with outer and inner radius, and a cylindrical shell with its radius and height labelled." width="760" height="280" loading="lazy" />

### Disk Method

Cut **perpendicular** to the axis of rotation. Each slice is a full circle with radius $r$:

$$
V = \pi \int_{a}^{b} r(x)^2 \, dx
$$

### Washer Method

Cut **perpendicular** to the axis of rotation. Use it when the region is between two functions, so each slice has a hole. Here $r_o$ is the outer radius and $r_i$ is the inner radius:

$$
V = \pi \int_{a}^{b} \left( r_o(x)^2 - r_i(x)^2 \right) dx
$$

### Shell Method

Cut **parallel** to the axis of rotation. Each slice is a thin cylinder. Around the y-axis the radius is $x$ and the height is $f(x)$:

$$
V = 2\pi \int_{a}^{b} (\text{radius})(\text{height}) \, dx = 2\pi \int_{a}^{b} x f(x) \, dx
$$

> **Note:** When rotating around another line, measure the radius from that line. Around $y = -2$ the radius is $f(x) - (-2)$. Around $y = 2$ it is $2 - f(x)$ when the curve is below the line.

**Example 1 (Disk):** Rotate $y = x^2(6-x)$ around the x-axis.

The curve meets the x-axis at $x = 0$ and $x = 6$:

$$
V = \pi \int_{0}^{6} \left( x^2(6-x) \right)^2 dx = \pi \int_{0}^{6} x^4(6-x)^2 \, dx
$$

$$
= \pi \left[ \frac{36x^5}{5} - 2x^6 + \frac{x^7}{7} \right]_{0}^{6} = \frac{93312\pi}{35}
$$

**Example 2 (Washer):** Rotate the region between $y = \sqrt{x}$ and $y = \frac{2x}{3}$ around $y = -2$.

$$
\sqrt{x} = \frac{2x}{3} \quad \Rightarrow \quad x = \frac{4x^2}{9} \quad \Rightarrow \quad x = 0, \ x = \frac{9}{4}
$$

The radii are measured from $y = -2$:

$$
r_o = \sqrt{x} + 2, \quad r_i = \frac{2x}{3} + 2
$$

$$
V = \pi \int_{0}^{9/4} \left( r_o^2 - r_i^2 \right) dx = \pi \int_{0}^{9/4} \left( 4\sqrt{x} - \frac{5x}{3} - \frac{4x^2}{9} \right) dx
$$

$$
= \pi \left[ \frac{8x^{3/2}}{3} - \frac{5x^2}{6} - \frac{4x^3}{27} \right]_{0}^{9/4} = \frac{99\pi}{32} \approx 9.7193
$$

**Example 3 (Shell):** Consider the first quadrant region bounded by $x = 0$, $x = 2$, $y = x^2 + 5$ and $y = 4 - x^2$.

**Step 1: Find the area**

$$
A = \int_{0}^{2} \left( x^2 + 5 - (4 - x^2) \right) dx = \left[ x + \frac{2x^3}{3} \right]_{0}^{2} = \frac{22}{3}
$$

**Step 2: Rotate the region around the vertical line $x = 4$**

The radius is $4 - x$ and the height is $2x^2 + 1$:

$$
V = 2\pi \int_{0}^{2} (4-x)(2x^2+1) \, dx = \frac{116\pi}{3}
$$

---

## Work

A **force** pushes or pulls an object. If a constant force $F$ moves an object by $\Delta x$, the **work** is:

$$
W = F \cdot \Delta x
$$

If the force is not constant, split $[a, b]$ into small pieces and add the work of each piece:

$$
W = \lim_{n \to \infty} \sum_{i=1}^{n} F(x_i^{\ast}) \ \Delta x = \int_{a}^{b} F(x) \, dx
$$

- **Force** is measured in Newtons (N), **distance** in meters (m) and **work** in Joules (J).
- Gravitational acceleration: $g \approx 9.8 \ \text{m/s}^2$
- Density of water: $\rho \approx 1000 \ \text{kg/m}^3$

### Springs

**Hooke's Law** says the force needed to hold a spring is proportional to how far it is stretched from its natural length:

$$
F = kx
$$

**Example:** A force of 40 N holds a spring that has been stretched from its natural length of 10 cm to 15 cm. How much work is done to stretch it from 15 cm to 18 cm?

$$
40 = k(0.05) \quad \Rightarrow \quad k = 800 \ \text{N/m}
$$

$$
W = \int_{0.05}^{0.08} 800x \, dx = \Big[ 400x^2 \Big]_{0.05}^{0.08} = 1.56 \ \text{J}
$$

### Cables

**Example:** A 200 lb cable is 100 ft long and hangs from the top of a tall building. How much work is required to lift the cable to the top?

The cable weighs $\frac{200}{100} = 2$ lb per foot. A small slice weighs $2 \ \Delta x$ and is lifted $x$ feet:

$$
W = \int_{0}^{100} 2x \, dx = \Big[ x^2 \Big]_{0}^{100} = 10000 \ \text{ft-lb}
$$

### Pumping Water

Every slice of water is lifted a different distance. For a slice at height $x$ with cross-sectional area $A(x)$:

$$
W = \int_{a}^{b} \rho g \cdot A(x) \cdot (\text{distance lifted}) \, dx
$$

<img src="/AppendixCalculusII/2.svg" alt="Side views of a tank that is wider at the top and of a triangular pool, each with one horizontal slice of water at height x." width="700" height="255" loading="lazy" />

**Example 1:** A tank full of water is 2 m long and 1.5 m tall. It is 2 m wide at the top and 1 m wide at the bottom. How much work is required to pump out the water?

**Step 1: Find the width of a slice with similar triangles**

$$
\frac{a}{0.5} = \frac{x}{1.5} \quad \Rightarrow \quad a = \frac{x}{3} \quad \Rightarrow \quad \text{width} = 1 + \frac{2x}{3}
$$

**Step 2: Find the work**

The area of a slice is $2\left(1 + \frac{2x}{3}\right)$ and it is lifted $1.5 - x$ meters:

$$
W = \int_{0}^{1.5} 19600 \left( 1 + \frac{2x}{3} \right)(1.5 - x) \, dx = 29400 \ \text{J}
$$

**Example 2:** A pool full of water is 5 m long and 4 m deep. Its side view is a triangle that is 7 m wide at the top. How much work is done by pumping the water 1 m above the top of the pool?

$$
\frac{a}{x} = \frac{7}{4} \quad \Rightarrow \quad a = \frac{7x}{4}
$$

The water is lifted to a height of 5 m, so the distance is $5 - x$:

$$
W = \int_{0}^{4} 9800 \cdot 5 \cdot \frac{7x}{4} (5-x) \, dx = 85750 \int_{0}^{4} (5x - x^2) \, dx
$$

$$
= 85750 \left[ \frac{5x^2}{2} - \frac{x^3}{3} \right]_{0}^{4} = 85750 \cdot \frac{56}{3} \approx 1600667 \ \text{J}
$$

**Example 3:** A reservoir full of water is a truncated cone that is 4 m tall. The radius is 3 m at the bottom and 5 m at the top. How much work is required to pump the water through a hose 1 m above the reservoir?

$$
\frac{a}{x} = \frac{2}{4} \quad \Rightarrow \quad r = 3 + \frac{x}{2}
$$

$$
W = 9800\pi \int_{0}^{4} \left( 3 + \frac{x}{2} \right)^2 (5-x) \, dx
$$

$$
= 9800\pi \cdot \frac{524}{3} \approx 5377569 \ \text{J}
$$

---

## Hydrostatic Force

Water pushes harder at greater depth. The force on a thin horizontal strip is the pressure times the area of the strip:

$$
F = \int_{a}^{b} \rho g \cdot (\text{depth}) \cdot (\text{width}) \, dy
$$

<img src="/AppendixCalculusII/3.svg" alt="Two water tanks with a door at the bottom: a 3 by 5 rectangle under 18 m of water, and a semicircle of radius 3 under 12 m of water." width="640" height="255" loading="lazy" />

**Example 1:** A rectangular door is 3 m wide and 5 m tall. It is at the bottom of a tank where the water is 18 m deep.

At height $y$ the depth is $18 - y$ and the width is $3$:

$$
F = \int_{0}^{5} 9800 \cdot (18-y) \cdot 3 \, dy = 29400 \left[ 18y - \frac{y^2}{2} \right]_{0}^{5} = 2278500 \ \text{N}
$$

**Example 2:** A semicircular door is 6 m wide. It is at the bottom of a tank where the water is 12 m deep.

The radius is $3$, so the width comes from the circle equation:

$$
x^2 + y^2 = 9 \quad \Rightarrow \quad \text{width} = 2x = 2\sqrt{9-y^2}
$$

$$
F = \int_{0}^{3} 9800 \cdot (12-y) \cdot 2\sqrt{9-y^2} \, dy
$$

$$
= 19600 \left( 12\int_{0}^{3} \sqrt{9-y^2} \, dy - \int_{0}^{3} y\sqrt{9-y^2} \, dy \right)
$$

The first integral is a quarter circle with area $\frac{9\pi}{4}$ and the second one equals $9$:

$$
F = 19600(27\pi - 9) \approx 1486131 \ \text{N}
$$

---

## Average Value of a Function

Take the average of $n$ sample points and use $n = \frac{b-a}{\Delta x}$:

$$
\frac{f(x_1^{\ast}) + \dots + f(x_n^{\ast})}{n} = \frac{1}{b-a} \sum_{i=1}^{n} f(x_i^{\ast}) \ \Delta x
$$

As $n \to \infty$ the sum becomes an integral:

$$
f_{avg} = \frac{1}{b-a} \int_{a}^{b} f(x) \, dx
$$

---

## Arc Length

If the curve is defined by $y = f(x)$ on the interval $[a, b]$, its length is:

$$
L = \int_{a}^{b} \sqrt{1 + \left( \frac{dy}{dx} \right)^2} \, dx
$$

If the curve is given by $x = x(t)$ and $y = y(t)$ for $a \leq t \leq b$, its length is:

$$
L = \int_{a}^{b} \sqrt{\left( \frac{dx}{dt} \right)^2 + \left( \frac{dy}{dt} \right)^2} \, dt
$$

---

## Center of Mass

If you have two masses $m_1$ and $m_2$ at positions $x_1$ and $x_2$, the center of mass is:

$$
\bar{x} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2} = \frac{\text{Total moment}}{\text{Total mass}}
$$

If the mass is spread evenly over a plate under $f(x)$ with density $\rho$, then $\rho$ cancels:

$$
\bar{x} = \frac{\rho\int_{a}^{b} x f(x) \, dx}{\rho\int_{a}^{b} f(x) \, dx}, \quad \bar{y} = \frac{\rho\int_{a}^{b} \frac{1}{2} f(x)^2 \, dx}{\rho\int_{a}^{b} f(x) \, dx}
$$

For a plate **between two curves**, where $f(x)$ is the top and $g(x)$ is the bottom:

$$
\bar{x} = \frac{\int_{a}^{b} x \left( f(x) - g(x) \right) dx}{\int_{a}^{b} \left( f(x) - g(x) \right) dx}, \quad \bar{y} = \frac{\frac{1}{2}\int_{a}^{b} \left( f(x)^2 - g(x)^2 \right) dx}{\int_{a}^{b} \left( f(x) - g(x) \right) dx}
$$

**Example:** Find the center of mass of the plate under $y = \cos(x)$ on $\left[ -\frac{\pi}{2}, \frac{\pi}{2} \right]$.

**Step 1: Find the area**

$$
A = \int_{-\pi/2}^{\pi/2} \cos(x) \, dx = \Big[ \sin(x) \Big]_{-\pi/2}^{\pi/2} = 1 - (-1) = 2
$$

**Step 2: Find the moments**

$$
M_y = \int_{-\pi/2}^{\pi/2} x\cos(x) \, dx = \Big[ x\sin(x) + \cos(x) \Big]_{-\pi/2}^{\pi/2} = \frac{\pi}{2} - \frac{\pi}{2} = 0
$$

This is zero because $\cos(x)$ is symmetric around the y-axis.

$$
M_x = \int_{-\pi/2}^{\pi/2} \frac{1}{2}\cos^2(x) \, dx = \frac{1}{4} \int_{-\pi/2}^{\pi/2} \left( 1 + \cos(2x) \right) dx
$$

$$
= \frac{1}{4} \left[ x + \frac{\sin(2x)}{2} \right]_{-\pi/2}^{\pi/2} = \frac{\pi}{4}
$$

**Step 3: Divide the moments by the area**

$$
\bar{x} = \frac{M_y}{A} = 0, \quad \bar{y} = \frac{M_x}{A} = \frac{\pi/4}{2} = \frac{\pi}{8}
$$

Therefore the center of mass is at $\left( 0, \frac{\pi}{8} \right)$.

---

## Euler's Method

Approximates the solution of a first-order differential equation when an exact solution is difficult or impossible to find. Given $\frac{dy}{dx} = f(x, y)$ with an initial condition and a step size $h$:

$$
x_{n+1} = x_n + h
$$

$$
y_{n+1} = y_n + h \cdot f(x_n, y_n)
$$

**Example:** Use 4 steps of Euler's Method with $h = 0.5$ to estimate the solution of $\frac{dy}{dx} = x + y$ given $y(-4) = 3.5$.

$$
x_1 = -3.5, \quad y_1 = 3.5 + 0.5(-4 + 3.5) = 3.25
$$

$$
x_2 = -3, \quad y_2 = 3.25 + 0.5(-3.5 + 3.25) = 3.125
$$

$$
x_3 = -2.5, \quad y_3 = 3.125 + 0.5(-3 + 3.125) = 3.1875
$$

$$
x_4 = -2, \quad y_4 = 3.1875 + 0.5(-2.5 + 3.1875) = 3.53125
$$

Therefore $y(-2) \approx 3.53125$.

---

## Differential Equations

A **differential equation** contains a function and its derivatives. An **initial value problem** also gives one point of the solution, which is used to find the constant $C$.

**Example:** Solve $\frac{dy}{dx} = x + 7$ with $y(0) = 3$.

$$
\int dy = \int (x+7) \, dx \quad \Rightarrow \quad y = \frac{x^2}{2} + 7x + C
$$

$$
y(0) = 3 \quad \Rightarrow \quad C = 3
$$

$$
y = \frac{x^2}{2} + 7x + 3
$$

### Separable Equations

A differential equation is **separable** if it can be written as a function of $x$ times a function of $y$:

$$
\frac{dy}{dx} = f(x) \cdot g(y)
$$

Move all $y$ terms to one side, all $x$ terms to the other side, then integrate.

**Example 1:** Solve $\frac{dy}{dx} = xy^2\cos(x^2)$ with $y(0) = 1$.

Separate and use $u = x^2$:

$$
\int y^{-2} \, dy = \int x\cos(x^2) \, dx \quad \Rightarrow \quad -\frac{1}{y} = \frac{\sin(x^2)}{2} + C
$$

$$
y(0) = 1 \quad \Rightarrow \quad C = -1
$$

$$
-\frac{1}{y} = \frac{\sin(x^2) - 2}{2} \quad \Rightarrow \quad y = \frac{2}{2 - \sin(x^2)}
$$

**Example 2:** Solve $\frac{dy}{dx} = x^2y$.

$$
\int \frac{1}{y} \, dy = \int x^2 \, dx \quad \Rightarrow \quad \ln|y| = \frac{x^3}{3} + C
$$

$$
y = \pm e^{C} \cdot e^{x^3/3} = Ae^{x^3/3}, \quad A \in \mathbb{R}
$$

There is no initial condition, so there are infinitely many solutions. If $y(0)$ is given, then $A = y(0)$.

**Example 3:** Solve $\frac{dy}{dx} = \frac{-x}{y-3}$ with $y(0) = 1$.

$$
\int (y-3) \, dy = \int -x \, dx \quad \Rightarrow \quad \frac{y^2}{2} - 3y = -\frac{x^2}{2} + C
$$

$$
\frac{1}{2} - 3 = 0 + C \quad \Rightarrow \quad C = -\frac{5}{2}
$$

$$
y^2 - 6y = -x^2 - 5 \quad \Rightarrow \quad x^2 + (y-3)^2 = 4
$$

The solution is part of a circle. Since $y(0) = 1$ is below the center, take the lower half:

$$
y = 3 - \sqrt{4 - x^2}
$$

---

## Growth and Decay

The rate of change is proportional to the current amount:

$$
\frac{dP}{dt} = kP \quad \Rightarrow \quad \ln|P| = kt + C \quad \Rightarrow \quad P(t) = P(0)e^{kt}
$$

- If $k > 0$ the amount **grows**.
- If $k < 0$ the amount **decays**.

**Example 1:** A population of cats grows at a relative rate of 3% per year. If the initial population is 1000, what is the population in 10 years?

$$
P(10) = 1000e^{(0.03)(10)} = 1000e^{0.3} \approx 1350
$$

**Example 2:** A population of bacteria grows exponentially. The initial size is 250 and 5 hours later it is 400. Find $P(t)$.

$$
400 = 250e^{5k} \quad \Rightarrow \quad k = \frac{\ln(400) - \ln(250)}{5} \approx 0.094
$$

$$
P(t) = 250e^{0.094t}
$$

**Example 3:** Carbon-14 has a half-life of 5730 years. A fossil has only 15% of its carbon-14 left. How old is the fossil?

**Step 1: Find $k$ from the half-life**

$$
m(0)e^{5730k} = \frac{m(0)}{2} \quad \Rightarrow \quad k = \frac{\ln(1/2)}{5730}
$$

**Step 2: Find the time when 15% is left**

$$
e^{kt} = 0.15 \quad \Rightarrow \quad t = \frac{\ln(0.15)}{k} = \frac{5730 \cdot \ln(0.15)}{\ln(1/2)} \approx 15683
$$

The fossil is approximately **15,683 years** old.

---

## Newton's Law of Cooling

The temperature of an object changes at a rate proportional to the difference between its temperature $T$ and the surrounding temperature $T_s$:

$$
\frac{dT}{dt} = k(T - T_s)
$$

Separate and integrate:

$$
\ln|T - T_s| = kt + C \quad \Rightarrow \quad T = T_s + Ae^{kt}
$$

At $t = 0$ we get $A = T(0) - T_s$:

$$
T(t) = T_s + (T(0) - T_s)e^{kt}
$$

**Example:** A cup of coffee is initially 40°C. We put it in a room with a temperature of 21°C.

$$
T(t) = 21 + (40 - 21)e^{kt} = 21 + 19e^{kt}
$$

> **Note:** To find $k$ we need one more measurement, such as the temperature after 5 minutes. For cooling, $k$ is negative.

---

## Mixing Problems

Let $y(t)$ be the amount of a substance in a tank at time $t$. The rate of change is what comes in minus what goes out:

$$
\frac{dy}{dt} = \text{Rate in} - \text{Rate out}
$$

**Example:** A tank contains 20 kg of salt dissolved in 5000 L of water. Brine with 0.03 kg of salt per liter enters at 25 L/min. The solution is kept well mixed and drains at the same rate. How much salt is in the tank after 30 minutes?

**Step 1: Write the equation**

$$
\frac{dy}{dt} = (0.03)(25) - \frac{y}{5000}(25) = \frac{75}{100} - \frac{y}{200} = \frac{150 - y}{200}
$$

**Step 2: Separate and integrate**

$$
\int \frac{1}{150-y} \, dy = \int \frac{1}{200} \, dt \quad \Rightarrow \quad -\ln|150-y| = \frac{t}{200} + C
$$

**Step 3: Use the initial condition $y(0) = 20$**

$$
C = -\ln(130) \quad \Rightarrow \quad \ln\left( \frac{130}{|150-y|} \right) = \frac{t}{200}
$$

$$
y(t) = 150 - 130e^{-t/200}
$$

**Step 4: Find the amount after 30 minutes**

$$
y(30) = 150 - 130e^{-30/200} \approx 38.1 \ \text{kg}
$$

---

## Sequences

A **sequence** $\{a_n\}$ is an ordered list of numbers. It **converges** if its limit is a finite number and **diverges** otherwise. Useful tools are **L'Hôpital's Rule** and the **Squeeze Theorem**.

**Example 1:** $a_n = 1 + (-1)^n$

$$
a_1 = 0, \quad a_2 = 2, \quad a_3 = 0, \quad \dots
$$

The terms oscillate between 0 and 2, so the limit does not exist. The sequence is **divergent**.

**Example 2:** $a_n = \frac{(-1)^n}{2n+1}$

$$
\lim_{n \to \infty} \frac{1}{2n+1} = 0 \quad \text{and} \quad \lim_{n \to \infty} \frac{-1}{2n+1} = 0
$$

Both the positive and negative terms go to 0. The sequence is **convergent**.

**Example 3:** $a_n = \frac{2^n}{3^{n+1}}$

$$
\lim_{n \to \infty} \frac{2^n}{3^n \cdot 3} = \lim_{n \to \infty} \frac{1}{3} \left( \frac{2}{3} \right)^n = \frac{1}{3} \cdot 0 = 0
$$

The sequence is **convergent**.

**Example 4:** $a_n = \frac{(n+2)!}{n!}$

$$
\lim_{n \to \infty} \frac{(n+2)(n+1)n!}{n!} = \lim_{n \to \infty} (n+2)(n+1) = \infty
$$

The sequence is **divergent**.

**Example 5:** $a_n = \ln(2n^2+1) - \ln(n^2+1)$

$$
\lim_{n \to \infty} \ln\left( \frac{2n^2+1}{n^2+1} \right) = \ln(2)
$$

The sequence is **convergent**.

**Example 6:** $a_n = \frac{(-1)^{n+1}}{n}$

$$
-\frac{1}{n} \leq \frac{(-1)^{n+1}}{n} \leq \frac{1}{n}
$$

Both sides go to 0, so the middle is **squeezed** to 0. The sequence is **convergent**.

**Example 7:** $a_n = \frac{1}{e^{\sqrt{n}}}$

Since $e^{\sqrt{n}} > \sqrt{n}$:

$$
0 < \frac{1}{e^{\sqrt{n}}} < \frac{1}{\sqrt{n}}, \quad \lim_{n \to \infty} \frac{1}{\sqrt{n}} = 0
$$

The sequence is **convergent** to 0 by the Squeeze Theorem.

**Example 8:** $a_n = \left( 1 + \frac{1}{n} \right)^n$

Take the logarithm of the limit $L$ and use L'Hôpital's Rule:

$$
\ln(L) = \lim_{n \to \infty} n\ln\left( 1 + \frac{1}{n} \right) = \lim_{n \to \infty} \frac{\ln\left( 1 + \frac{1}{n} \right)}{\frac{1}{n}}
$$

$$
= \lim_{n \to \infty} \frac{\frac{1}{1 + \frac{1}{n}} \cdot \left( -\frac{1}{n^2} \right)}{-\frac{1}{n^2}} = \lim_{n \to \infty} \frac{1}{1 + \frac{1}{n}} = 1
$$

Since $\ln(L) = 1$, the limit is $L = e$. The sequence is **convergent**.

**Example 9:** $a_n = \frac{4+4n^2}{n+8n^2}$

Divide the top and bottom by $n^2$:

$$
\lim_{n \to \infty} \frac{\frac{4}{n^2} + 4}{\frac{1}{n} + 8} = \frac{4}{8} = \frac{1}{2}
$$

The sequence is **convergent**.

**Example 10:** $a_n = \frac{\cos^2(n)}{4^n}$

$$
0 \leq \frac{\cos^2(n)}{4^n} \leq \frac{1}{4^n}, \quad \lim_{n \to \infty} \frac{1}{4^n} = 0
$$

The sequence is **convergent** to 0 by the Squeeze Theorem.

**Example 11:** $a_n = \ln(8n^2+7) - \ln(n^2+7)$

$$
\lim_{n \to \infty} \ln\left( \frac{8n^2+7}{n^2+7} \right) = \ln(8)
$$

The sequence is **convergent**.

---

## Series

A **series** is the sum of the terms of a sequence. It **converges** if its partial sums approach a finite number and **diverges** otherwise.

When comparing terms for large $n$, the faster growing term wins:

$$
n^n > n! > 2^n > n^2 > \ln(n)
$$

| Test | Converges | Diverges |
| :---: | :---: | :---: |
| Divergence Test | Never proves it | Limit of the terms is not 0 |
| Geometric Series | $\lvert r \rvert < 1$ | $\lvert r \rvert \geq 1$ |
| p-Series | $p > 1$ | $p \leq 1$ |
| Integral Test | Integral is finite | Integral is infinite |
| Comparison Test | Smaller than a convergent series | Larger than a divergent series |
| Alternating Series Test | Terms are positive, decreasing and go to 0 | Never proves it |
| Ratio and Root Tests | $L < 1$ | $L > 1$ |

---

## Divergence Test

If the terms do not go to 0, the series cannot converge:

$$
\lim_{n \to \infty} a_n \neq 0 \quad \Rightarrow \quad \sum a_n \ \text{is divergent}
$$

> **Note:** If the limit **is** 0, the test is **inconclusive**. For example, the terms of $\sum \frac{1}{n}$ go to 0 but the series still diverges.

**Example 1:**

$$
\sum_{n=1}^{\infty} \frac{3n-1}{5n+2}, \quad \lim_{n \to \infty} \frac{3n-1}{5n+2} = \frac{3}{5} \neq 0
$$

Therefore the series is **divergent**.

**Example 2:**

$$
\sum_{n=2}^{\infty} \frac{3}{4 + \left( \frac{6}{81} \right)^n}, \quad \lim_{n \to \infty} \frac{3}{4 + \left( \frac{6}{81} \right)^n} = \frac{3}{4+0} \neq 0
$$

Therefore the series is **divergent**.

---

## Geometric Series

Each term is the previous term multiplied by the same number $r$:

$$
\sum_{n=1}^{\infty} ar^{n}
$$

- If $|r| < 1$ the series is **convergent**.
- If $|r| \geq 1$ the series is **divergent**.

When it converges, the sum is:

$$
S = \frac{\text{first term}}{1-r}
$$

> **Note:** Always convert $-n$ to $n$ in the exponent first. For example $3^{-n} = \left( \frac{1}{3} \right)^n$.

**Example 1:**

$$
\sum_{n=1}^{\infty} 5 \cdot 3^{-n} = \sum_{n=1}^{\infty} \frac{5}{3^n}, \quad r = \frac{1}{3}, \quad \text{first term} = \frac{5}{3}
$$

$$
S = \frac{5/3}{1 - 1/3} = \frac{5}{2}
$$

**Example 2:**

$$
\sum_{n=1}^{\infty} (-1)^n \cdot \frac{3}{4^n} = -\frac{3}{4} + \frac{3}{16} - \frac{3}{64} + \frac{3}{256} - \dots
$$

Split it into the negative terms and the positive terms. Both have $r = \frac{1}{16}$:

$$
-\left[ \frac{3}{4} + \frac{3}{64} + \dots \right] + \left[ \frac{3}{16} + \frac{3}{256} + \dots \right]
$$

$$
S = -\frac{3/4}{1 - 1/16} + \frac{3/16}{1 - 1/16} = -\frac{4}{5} + \frac{1}{5} = -\frac{3}{5}
$$

> **Note:** Using $r = -\frac{1}{4}$ directly gives the same answer.

**Example 3:**

$$
\sum_{n=2}^{\infty} \frac{1+2^n}{3^n} = \sum_{n=2}^{\infty} \frac{1}{3^n} + \sum_{n=2}^{\infty} \left( \frac{2}{3} \right)^n
$$

$$
S = \frac{1/9}{1 - 1/3} + \frac{4/9}{1 - 2/3} = \frac{1}{6} + \frac{4}{3} = \frac{3}{2}
$$

**Example 4:**

$$
\sum_{n=1}^{\infty} 2^{2n} \cdot 3^{1-n} = \sum_{n=1}^{\infty} 3 \left( \frac{4}{3} \right)^n
$$

Since $r = \frac{4}{3} > 1$, the series is **divergent**.

**Example 5:**

$$
\sum_{n=1}^{\infty} \frac{e^{2n+1}}{6^{n-1}} = \sum_{n=1}^{\infty} 6e \left( \frac{e^2}{6} \right)^n
$$

Since $r = \frac{e^2}{6} \approx 1.23 > 1$, the series is **divergent**.

**Example 6:**

$$
\sum_{n=1}^{\infty} \left( \frac{5}{\pi^{n+1}} - \frac{2^n}{5^{n+1}} \right) = \frac{5}{\pi} \sum_{n=1}^{\infty} \frac{1}{\pi^n} - \frac{1}{5} \sum_{n=1}^{\infty} \left( \frac{2}{5} \right)^n
$$

Both $r = \frac{1}{\pi}$ and $r = \frac{2}{5}$ are less than 1, so the series is **convergent**:

$$
S = \frac{5}{\pi(\pi-1)} - \frac{2}{15} \approx 0.6098
$$

---

## Telescoping Series

The terms cancel each other, leaving only the first and last ones. Write the partial sum $S_N$ and take the limit:

- If $S_N$ approaches a number, the series is **convergent**.
- If $S_N$ approaches infinity, the series is **divergent**.

**Example 1:**

$$
\sum_{n=1}^{\infty} \frac{4}{16n^2-8n-3} = \sum_{n=1}^{\infty} \frac{4}{(4n-3)(4n+1)}
$$

**Step 1: Use partial fractions**

$$
4 = A(4n+1) + B(4n-3) \quad \Rightarrow \quad A = 1, \ B = -1
$$

**Step 2: Cancel the terms**

$$
S_N = \left( 1 - \frac{1}{5} \right) + \left( \frac{1}{5} - \frac{1}{9} \right) + \dots + \left( \frac{1}{4N-3} - \frac{1}{4N+1} \right)
$$

$$
\lim_{N \to \infty} \left( 1 - \frac{1}{4N+1} \right) = 1
$$

Therefore the series is **convergent** and its sum is 1.

**Example 2:**

$$
\sum_{n=1}^{\infty} \frac{1}{n^2+n} = \sum_{n=1}^{\infty} \left( \frac{1}{n} - \frac{1}{n+1} \right)
$$

$$
S_N = \left( 1 - \frac{1}{2} \right) + \left( \frac{1}{2} - \frac{1}{3} \right) + \dots + \left( \frac{1}{N} - \frac{1}{N+1} \right)
$$

$$
\lim_{N \to \infty} \left( 1 - \frac{1}{N+1} \right) = 1
$$

Therefore the series is **convergent** and its sum is 1.

**Example 3:**

$$
\sum_{n=3}^{\infty} \ln\left( \frac{n+2}{n} \right) = \sum_{n=3}^{\infty} \Big( \ln(n+2) - \ln(n) \Big)
$$

$$
\ln(5) - \ln(3) + \ln(6) - \ln(4) + \ln(7) - \ln(5) + \ln(8) - \ln(6) + \dots
$$

Only the first two negative terms and the last two positive terms are left:

$$
\lim_{N \to \infty} \Big( \ln(N+1) + \ln(N+2) - \ln(3) - \ln(4) \Big) = \infty
$$

Therefore the series is **divergent**.

---

## p-Series Test

Here $a$ is any nonzero constant and the denominator has only one power of $n$, with no other terms added or subtracted:

$$
\sum_{n=1}^{\infty} \frac{1}{an^p} \quad
\begin{cases}
\text{convergent}, & p > 1 \\[6pt]
\text{divergent}, & p \leq 1
\end{cases}
$$

---

## Integral Test

If $a_n = f(n)$ can be integrated, we can use the integral test. The function must be:

- **Continuous**
- **Positive**
- **Decreasing**, which means $f^{\prime}(x) < 0$

Then the series and the integral either **both converge** or **both diverge**:

$$
\sum_{n=k}^{\infty} a_n \quad \text{and} \quad \int_{k}^{\infty} f(x) \, dx
$$

> **Note:** The value of the integral is not the sum of the series.

**Example 1:**

$$
\sum_{n=3}^{\infty} \frac{\ln(n)}{n}
$$

The function is continuous and positive on $[3, \infty)$. It is also decreasing because $\ln(x) > 1$ for $x \geq 3$:

$$
\frac{d}{dx} \left( \frac{\ln(x)}{x} \right) = \frac{1 - \ln(x)}{x^2} < 0
$$

$$
\int_{3}^{\infty} \frac{\ln(x)}{x} \, dx = \lim_{t \to \infty} \left[ \frac{(\ln x)^2}{2} \right]_{3}^{t} = \infty
$$

Therefore the series is **divergent**.

**Example 2:**

$$
\sum_{n=2}^{\infty} \frac{2}{n(\ln n)^2}
$$

The function is continuous and positive on $[2, \infty)$. The denominator increases, so the function is decreasing. Let $u = \ln(x)$:

$$
\int_{2}^{\infty} \frac{2}{x(\ln x)^2} \, dx = \lim_{t \to \infty} \left[ -\frac{2}{\ln(x)} \right]_{2}^{t} = 0 + \frac{2}{\ln(2)}
$$

The integral is finite, therefore the series is **convergent**.

---

## Comparison Test

Suppose $\sum a_n$ and $\sum b_n$ have positive terms:

1. If $a_n \leq b_n$ and $\sum b_n$ is **convergent**, then $\sum a_n$ is also **convergent**.
2. If $a_n \geq b_n$ and $\sum b_n$ is **divergent**, then $\sum a_n$ is also **divergent**.

> **Note:** Being smaller than a divergent series, or larger than a convergent series, tells us nothing.

**Example 1:**

$$
\sum_{n=1}^{\infty} \frac{4}{n^2+7n+2}, \quad \frac{4}{n^2+7n+2} \leq \frac{4}{n^2}
$$

Since $p = 2 > 1$, the larger series converges. Therefore the series is **convergent**.

**Example 2:**

$$
\sum_{n=1}^{\infty} \frac{\ln(n)}{n}, \quad \frac{\ln(n)}{n} \geq \frac{1}{n} \quad \text{for } n \geq 3
$$

Since $p = 1$, the smaller series diverges. Therefore the series is **divergent**.

> **Note:** The first few terms never change whether a series converges, so the inequality only needs to hold from some $n$ onward.

---

## Limit Comparison Test

Suppose $\sum a_n$ and $\sum b_n$ have positive terms. If the limit is a finite number greater than 0, then both series converge or both diverge:

$$
\lim_{n \to \infty} \frac{a_n}{b_n} = c > 0
$$

**Example 1:**

$$
\sum_{n=1}^{\infty} \frac{1}{3^n-1}, \quad \text{let } b_n = \frac{1}{3^n}
$$

$$
\lim_{n \to \infty} \frac{3^n}{3^n-1} = \lim_{n \to \infty} \frac{1}{1 - \frac{1}{3^n}} = 1 > 0
$$

$\sum \frac{1}{3^n}$ is a convergent geometric series. Therefore the series is **convergent**.

**Example 2:**

$$
\sum_{n=1}^{\infty} \frac{2n^2+6n}{\sqrt{5+n^5}}, \quad \text{let } b_n = \frac{n^2}{\sqrt{n^5}} = \frac{1}{\sqrt{n}}
$$

$$
\lim_{n \to \infty} \frac{(2n^2+6n)\sqrt{n}}{\sqrt{5+n^5}} = \lim_{n \to \infty} \frac{2 + \frac{6}{n}}{\sqrt{\frac{5}{n^5} + 1}} = 2 > 0
$$

$\sum \frac{1}{\sqrt{n}}$ diverges because $p = \frac{1}{2} \leq 1$. Therefore the series is **divergent**.

---

## Alternating Series Test

The integral and comparison tests need positive terms. When the signs alternate, use this test on:

$$
\sum (-1)^n b_n
$$

The series is **convergent** if:

1. $b_n$ is positive
2. $b_n$ is decreasing, which means $b_{n+1} \leq b_n$
3. $\lim_{n \to \infty} b_n = 0$

**Example 1:**

$$
\sum_{n=1}^{\infty} (-1)^{n+1} \cdot \frac{1}{n}, \quad b_n = \frac{1}{n} > 0
$$

$$
\frac{d}{dn} \left( \frac{1}{n} \right) = -\frac{1}{n^2} < 0, \quad \lim_{n \to \infty} \frac{1}{n} = 0
$$

Therefore the series is **convergent**.

**Example 2:**

$$
\sum_{n=1}^{\infty} \frac{(-1)^n n}{n^2+1}, \quad b_n = \frac{n}{n^2+1} > 0
$$

$$
\frac{d}{dn} \left( \frac{n}{n^2+1} \right) = \frac{1-n^2}{(n^2+1)^2} < 0 \quad \text{for } n > 1, \quad \lim_{n \to \infty} \frac{n}{n^2+1} = 0
$$

Therefore the series is **convergent**.

### Estimation of Alternating Series

If we stop at the term $N$, the error is at most the size of the **next term**:

$$
|S - S_N| \leq b_{N+1}
$$

**Example:** How many terms are needed to estimate this sum with an error less than 0.001?

$$
\sum_{n=0}^{\infty} \frac{(-1)^n}{n!}, \quad b_n = \frac{1}{n!}
$$

$$
\frac{1}{(N+1)!} < \frac{1}{1000} \quad \Rightarrow \quad (N+1)! > 1000
$$

Since $6! = 720$ and $7! = 5040$, we need $N + 1 = 7$. Therefore $N = 6$.

---

## Absolute and Conditional Convergence

- $\sum a_n$ is **absolutely convergent** if $\sum |a_n|$ converges.
- $\sum a_n$ is **conditionally convergent** if $\sum a_n$ converges but $\sum |a_n|$ diverges.

> **Note:** If a series is absolutely convergent then it is convergent, so there is no need for the Alternating Series Test. The Alternating Series Test alone does not guarantee absolute convergence.

**Example 1:**

$$
\sum_{n=1}^{\infty} (-1)^{n-1} \cdot \frac{1}{n^2}
$$

$$
\sum_{n=1}^{\infty} \left| (-1)^{n-1} \cdot \frac{1}{n^2} \right| = \sum_{n=1}^{\infty} \frac{1}{n^2}
$$

Since $p = 2 > 1$, the series is **absolutely convergent**.

**Example 2:**

$$
\sum_{n=1}^{\infty} \frac{(-1)^n n}{n^2+1}
$$

For the absolute values, use the Limit Comparison Test with $\frac{1}{n}$:

$$
\lim_{n \to \infty} \frac{n}{n^2+1} \cdot \frac{n}{1} = 1 > 0
$$

$\sum \frac{1}{n}$ diverges, so $\sum |a_n|$ diverges. We already showed that the series itself converges by the Alternating Series Test. Therefore it is **conditionally convergent**.

---

## Ratio Test

Works well with factorials and powers of $n$:

$$
L = \lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right| \quad
\begin{cases}
\text{absolutely convergent}, & L < 1 \\[6pt]
\text{divergent}, & L > 1 \\[6pt]
\text{inconclusive}, & L = 1
\end{cases}
$$

**Example 1:**

$$
\sum_{n=1}^{\infty} \frac{11^n}{n!}
$$

$$
L = \lim_{n \to \infty} \frac{11^{n+1}}{(n+1)!} \cdot \frac{n!}{11^n} = \lim_{n \to \infty} \frac{11}{n+1} = 0 < 1
$$

Therefore the series is **absolutely convergent**.

**Example 2:**

$$
\sum_{n=2}^{\infty} \frac{(-1)^n}{n\ln(n)}
$$

$$
L = \lim_{n \to \infty} \frac{n}{n+1} \cdot \frac{\ln(n)}{\ln(n+1)} = 1 \cdot 1 = 1
$$

The Ratio Test is **inconclusive**, so use the Alternating Series Test with $b_n = \frac{1}{n\ln(n)}$:

- $b_n$ is positive for $n \geq 2$
- $\lim_{n \to \infty} b_n = 0$
- $b_n$ is decreasing because $(n+1)\ln(n+1) > n\ln(n)$

Therefore the series is **convergent**. The convergence is only conditional, because $\int_{2}^{\infty} \frac{1}{x\ln(x)} \, dx$ diverges.

---

## Root Test

Works well when the whole term is raised to the power $n$:

$$
L = \lim_{n \to \infty} \sqrt[n]{|a_n|} \quad
\begin{cases}
\text{absolutely convergent}, & L < 1 \\[6pt]
\text{divergent}, & L > 1 \\[6pt]
\text{inconclusive}, & L = 1
\end{cases}
$$

**Example:**

$$
\sum_{n=1}^{\infty} \left( \frac{5n+6}{7n+4} \right)^n
$$

$$
L = \lim_{n \to \infty} \frac{5n+6}{7n+4} = \frac{5}{7} < 1
$$

Therefore the series is **convergent**.

---

## Power Series

A **power series** is a series with a variable $x$, where $a$ is the **center** and $c_n$ are the **coefficients**:

$$
f(x) = \sum_{n=0}^{\infty} c_n(x-a)^n
$$

The function is defined for every $x$ where the series converges. At $x = a$ it always converges and the sum is $c_0$. There are three possibilities:

1. The series converges **only** at $x = a$. The radius of convergence is $R = 0$.
2. The series converges for **every** real number. The interval is $(-\infty, \infty)$ and $R = \infty$.
3. There is a number $R > 0$ such that the series converges for $|x-a| < R$ and diverges for $|x-a| > R$.

> **Note:** Use the **Ratio Test** to find $R$. In the third case, check both endpoints separately because the Ratio Test is inconclusive there.

**Example 1:** Find the interval and radius of convergence.

$$
\sum_{n=1}^{\infty} \frac{x^n}{n^2 \cdot 2^n}
$$

**Step 1: Ratio Test**

$$
L = \lim_{n \to \infty} \left| \frac{x^{n+1}}{(n+1)^2 \cdot 2^{n+1}} \cdot \frac{n^2 \cdot 2^n}{x^n} \right| = \lim_{n \to \infty} \frac{|x|}{2} \left( \frac{n}{n+1} \right)^2 = \frac{|x|}{2}
$$

$$
\frac{|x|}{2} < 1 \quad \Rightarrow \quad -2 < x < 2, \quad R = 2
$$

**Step 2: Check the endpoints**

$$
x = -2: \quad \sum_{n=1}^{\infty} \frac{(-2)^n}{n^2 \cdot 2^n} = \sum_{n=1}^{\infty} \frac{(-1)^n}{n^2} \quad \text{convergent}
$$

$$
x = 2: \quad \sum_{n=1}^{\infty} \frac{2^n}{n^2 \cdot 2^n} = \sum_{n=1}^{\infty} \frac{1}{n^2} \quad \text{convergent}
$$

Therefore the interval of convergence is $[-2, 2]$.

**Example 2:**

$$
\sum_{n=1}^{\infty} \frac{(-1)^n n}{4^n} (x+3)^n
$$

The center is $a = -3$:

$$
L = \lim_{n \to \infty} |x+3| \cdot \frac{n+1}{4n} = \frac{|x+3|}{4} < 1
$$

$$
-4 < x + 3 < 4 \quad \Rightarrow \quad -7 < x < 1, \quad R = 4
$$

At $x = -7$ the series is $\sum n$ and at $x = 1$ it is $\sum (-1)^n n$. Both diverge because their terms do not go to 0. Therefore the interval of convergence is $(-7, 1)$.

**Example 3:**

$$
\sum_{n=0}^{\infty} n!(2x+1)^n
$$

$$
L = \lim_{n \to \infty} (n+1)|2x+1| = \infty \quad \text{unless } 2x + 1 = 0
$$

The series converges only at $x = -\frac{1}{2}$. Therefore $R = 0$.

**Example 4:**

$$
\sum_{n=1}^{\infty} \frac{(x-6)^n}{n^n}
$$

$$
L = |x-6| \cdot \lim_{n \to \infty} \frac{n^n}{(n+1)^{n+1}} = 0 < 1
$$

This is true for every $x$. Therefore the interval is $(-\infty, \infty)$ and $R = \infty$.

---

## Taylor and Maclaurin Series

If $f(x)$ can be written as a power series centered at $x_0$, that series is its **Taylor series**:

$$
f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!} (x-x_0)^n
$$

$$
= f(x_0) + f^{\prime}(x_0)(x-x_0) + \frac{f^{\prime\prime}(x_0)}{2!}(x-x_0)^2 + \frac{f^{\prime\prime\prime}(x_0)}{3!}(x-x_0)^3 + \dots
$$

A **Maclaurin series** is a Taylor series centered at $x_0 = 0$:

$$
f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(0)}{n!} x^n = f(0) + f^{\prime}(0)x + \frac{f^{\prime\prime}(0)}{2!}x^2 + \frac{f^{\prime\prime\prime}(0)}{3!}x^3 + \dots
$$

**Example 1:** Find the Maclaurin series of $f(x) = e^x$.

Every derivative of $e^x$ is $e^x$, so $f^{(n)}(0) = e^0 = 1$:

$$
e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots = \sum_{n=0}^{\infty} \frac{x^n}{n!}
$$

$$
L = \lim_{n \to \infty} \left| \frac{x^{n+1}}{(n+1)!} \cdot \frac{n!}{x^n} \right| = \lim_{n \to \infty} \frac{|x|}{n+1} = 0
$$

It converges for every $x$, so the interval is $(-\infty, \infty)$ and $R = \infty$.

**Example 2:** Find the Maclaurin series of $f(x) = \frac{1}{1-x}$.

$$
f^{\prime}(x) = \frac{1}{(1-x)^2}, \quad f^{\prime\prime}(x) = \frac{2}{(1-x)^3}, \quad f^{\prime\prime\prime}(x) = \frac{6}{(1-x)^4}
$$

$$
f(0) = 1, \quad f^{\prime}(0) = 1!, \quad f^{\prime\prime}(0) = 2!, \quad f^{\prime\prime\prime}(0) = 3!, \quad f^{(n)}(0) = n!
$$

$$
\frac{1}{1-x} = \sum_{n=0}^{\infty} \frac{n!}{n!} x^n = \sum_{n=0}^{\infty} x^n
$$

The interval is $(-1, 1)$ and $R = 1$.

**Example 3:** Find the Maclaurin series of $f(x) = \sin(x)$.

$$
f(0) = 0, \quad f^{\prime}(0) = 1, \quad f^{\prime\prime}(0) = 0, \quad f^{\prime\prime\prime}(0) = -1, \quad \dots
$$

Only the odd powers are left, and their signs alternate:

$$
\sin(x) = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \dots = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!}
$$

The interval is $(-\infty, \infty)$ and $R = \infty$.

### Common Maclaurin Series

$$
\frac{1}{1-x} = \sum_{n=0}^{\infty} x^n, \quad -1 < x < 1
$$

$$
e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}, \quad -\infty < x < \infty
$$

$$
\sin(x) = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!}, \quad -\infty < x < \infty
$$

$$
\cos(x) = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{(2n)!}, \quad -\infty < x < \infty
$$

### Building New Series

We can substitute into a known series instead of taking derivatives. The whole argument replaces $x$, including inside the power.

**From $\frac{1}{1-x}$:**

$$
\frac{1}{1+x} = \sum_{n=0}^{\infty} (-x)^n = \sum_{n=0}^{\infty} (-1)^n x^n, \quad -1 < x < 1
$$

$$
\frac{x^2}{1-3x} = x^2 \sum_{n=0}^{\infty} (3x)^n = \sum_{n=0}^{\infty} 3^n x^{n+2}, \quad -\frac{1}{3} < x < \frac{1}{3}
$$

$$
\frac{2}{3-x} = \frac{2}{3} \cdot \frac{1}{1 - \frac{x}{3}} = \sum_{n=0}^{\infty} \frac{2x^n}{3^{n+1}}, \quad -3 < x < 3
$$

**From $e^x$:**

$$
e^{x^2} = \sum_{n=0}^{\infty} \frac{x^{2n}}{n!}
$$

$$
e^{2x-1} = e^{-1} \cdot e^{2x} = \sum_{n=0}^{\infty} \frac{2^n x^n}{e \cdot n!}
$$

$$
x^3e^{4x} = x^3 \sum_{n=0}^{\infty} \frac{(4x)^n}{n!} = \sum_{n=0}^{\infty} \frac{4^n x^{n+3}}{n!}
$$

**From $\sin(x)$:**

$$
\sin(3x) = \sum_{n=0}^{\infty} \frac{(-1)^n (3x)^{2n+1}}{(2n+1)!}
$$

$$
\sin(x^2) = \sum_{n=0}^{\infty} \frac{(-1)^n x^{4n+2}}{(2n+1)!}
$$

**From $\cos(x)$:**

$$
\cos(2x) = \sum_{n=0}^{\infty} \frac{(-1)^n (2x)^{2n}}{(2n)!}
$$

$$
\cos(x^3) = \sum_{n=0}^{\infty} \frac{(-1)^n x^{6n}}{(2n)!}
$$

**By taking derivatives:** Find the Maclaurin series of $\frac{1}{(1-x)^3}$.

$$
\frac{d}{dx} \left( \frac{1}{1-x} \right) = \frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} nx^{n-1}
$$

$$
\frac{d}{dx} \left( \frac{1}{(1-x)^2} \right) = \frac{2}{(1-x)^3} = \sum_{n=2}^{\infty} n(n-1)x^{n-2}
$$

Divide both sides by 2:

$$
\frac{1}{(1-x)^3} = \sum_{n=2}^{\infty} \frac{n(n-1)}{2} x^{n-2}, \quad -1 < x < 1
$$

---

## Estimating Integrals with Series

Some functions have no simple antiderivative. We can integrate their Maclaurin series instead and use the alternating series error:

$$
|R_N| \leq b_{N+1}
$$

**Example 1:** Estimate the integral with an error less than 0.001.

$$
I = \int_{0}^{1} e^{-x^2} \, dx
$$

**Step 1: Integrate the series**

$$
e^{-x^2} = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{n!}
$$

$$
I = \sum_{n=0}^{\infty} \frac{(-1)^n}{n!} \int_{0}^{1} x^{2n} \, dx = \sum_{n=0}^{\infty} \frac{(-1)^n}{n!(2n+1)}
$$

**Step 2: Find the first term smaller than the error**

$$
b_n = \frac{1}{n!(2n+1)}
$$

$$
b_3 = \frac{1}{42} \approx 0.0238, \quad b_4 = \frac{1}{216} \approx 0.00463, \quad b_5 = \frac{1}{1320} \approx 0.00076
$$

Since $b_5 < 0.001$, it is enough to stop at $N = 4$.

**Step 3: Add the terms**

$$
S_4 = 1 - \frac{1}{3} + \frac{1}{10} - \frac{1}{42} + \frac{1}{216} \approx 0.74749
$$

Therefore $I \approx 0.74749$ with an error less than 0.001.

**Example 2:** Estimate the integral with an error less than $10^{-7}$.

$$
I = \int_{0}^{1} \cos(x^2) \, dx
$$

**Step 1: Integrate the series**

$$
\cos(x^2) = \sum_{n=0}^{\infty} \frac{(-1)^n x^{4n}}{(2n)!}
$$

$$
I = \sum_{n=0}^{\infty} \frac{(-1)^n}{(2n)!(4n+1)}
$$

**Step 2: Find the first term smaller than the error**

$$
b_n = \frac{1}{(2n)!(4n+1)}
$$

$$
b_3 = \frac{1}{9360} \approx 1.07 \times 10^{-4}, \quad b_4 \approx 1.46 \times 10^{-6}, \quad b_5 \approx 1.31 \times 10^{-8}
$$

Since $b_5 < 10^{-7}$, it is enough to stop at $N = 4$.

**Step 3: Add the terms**

$$
S_4 = 1 - \frac{1}{10} + \frac{1}{216} - \frac{1}{9360} + \frac{1}{685440} \approx 0.90452425
$$

Therefore $I \approx 0.90452425$ with an error less than $10^{-7}$.

---

## Binomial Series

Expands $(1+x)$ raised to any real power $a$, for $|x| < 1$:

$$
(1+x)^a = \sum_{n=0}^{\infty} \binom{a}{n} x^n
$$

$$
\binom{a}{n} = \begin{cases}
1, & n = 0 \\[6pt]
\frac{a(a-1)(a-2) \cdots (a-n+1)}{n!}, & n \geq 1
\end{cases}
$$

**Example 1:** Find the Maclaurin series of $f(x) = \sqrt{1+x}$.

Here $a = \frac{1}{2}$. Each derivative brings down a new coefficient:

$$
f^{\prime}(x) = \frac{1}{2}(1+x)^{-1/2}
$$

$$
f^{\prime\prime}(x) = \frac{1}{2}\left( -\frac{1}{2} \right)(1+x)^{-3/2}
$$

$$
f^{\prime\prime\prime}(x) = \frac{1}{2}\left( -\frac{1}{2} \right)\left( -\frac{3}{2} \right)(1+x)^{-5/2}
$$

$$
f(0) = 1, \quad f^{\prime}(0) = \frac{1}{2}, \quad f^{\prime\prime}(0) = -\frac{1}{4}, \quad f^{\prime\prime\prime}(0) = \frac{3}{8}
$$

Divide each one by $n!$:

$$
\sqrt{1+x} = 1 + \frac{1}{2}x - \frac{1}{8}x^2 + \frac{1}{16}x^3 - \dots
$$

$$
= 1 + \frac{1}{2}x + \sum_{n=2}^{\infty} \frac{(-1)^{n-1} \cdot 1 \cdot 3 \cdot 5 \cdots (2n-3)}{2^n n!} x^n
$$

**Example 2:** Find the Maclaurin series of $f(x) = \frac{1}{(2+x)^3}$.

**Step 1: Write it in the form $(1+u)^a$**

$$
(2+x)^{-3} = 2^{-3} \left( 1 + \frac{x}{2} \right)^{-3} = \frac{1}{8} \sum_{n=0}^{\infty} \binom{-3}{n} \left( \frac{x}{2} \right)^n
$$

**Step 2: Simplify the coefficient**

$$
\binom{-3}{n} = \frac{(-3)(-4)(-5) \cdots (-3-n+1)}{n!} = \frac{(-1)^n \cdot 3 \cdot 4 \cdot 5 \cdots (n+2)}{n!}
$$

$$
3 \cdot 4 \cdot 5 \cdots (n+2) = \frac{(n+2)!}{2!} \quad \Rightarrow \quad \binom{-3}{n} = \frac{(-1)^n (n+2)(n+1)}{2}
$$

**Step 3: Write the series**

$$
\frac{1}{(2+x)^3} = \frac{1}{8} \sum_{n=0}^{\infty} \frac{(-1)^n (n+2)(n+1)}{2} \left( \frac{x}{2} \right)^n, \quad |x| < 2
$$

---

## Domain and Range

For a function of several variables, the **domain** is the set of all inputs where the function is defined and the **range** is the set of all outputs.

**Example 1:** Find the domain of $f(x, y) = \ln(xy)$.

The logarithm needs $xy > 0$, so $x$ and $y$ must have the same sign:

$$
D = \{ (x, y) \in \mathbb{R}^2 \mid x, y > 0 \ \text{or} \ x, y < 0 \}
$$

**Example 2:** Find the domain of $f(x, y, z) = \frac{\sqrt{x+y+z}}{x-1}$.

$$
D = \{ (x, y, z) \in \mathbb{R}^3 \mid x + y + z \geq 0 \ \text{and} \ x \neq 1 \}
$$

**Example 3:** Find the range of $f(x, y) = -2 - 3\sqrt{x+y-4}$.

$$
\sqrt{x+y-4} \geq 0 \quad \Rightarrow \quad -3\sqrt{x+y-4} \leq 0 \quad \Rightarrow \quad z \leq -2
$$

$$
R = \{ z \in \mathbb{R} \mid z \leq -2 \}
$$

---

## Traces and Level Curves

The **graph** of $f(x, y)$ is a surface in $\mathbb{R}^3$:

$$
G = \{ (x, y, z) \mid (x, y) \in D, \ z = f(x, y) \}
$$

- A **trace** is the curve we get when we fix $x$ or $y$ as a constant $k$.
- A **level curve** is the curve we get when we fix $z$ as a constant $c$.

**Example 1:** Describe the traces and level curves of $z = x^2 + y^2$.

$$
x = k \quad \Rightarrow \quad z = k^2 + y^2 \quad \text{(parabola opening up)}
$$

$$
y = k \quad \Rightarrow \quad z = x^2 + k^2 \quad \text{(parabola opening up)}
$$

$$
z = c \quad \Rightarrow \quad x^2 + y^2 = c \quad \text{(circle with radius } \sqrt{c} \text{)}
$$

At $z = 0$ the level curve is only the point $(0, 0)$. The surface is a bowl called a **paraboloid**.

<img src="/AppendixCalculusII/4.svg" alt="Level curves of x squared plus y squared, which are circles, next to its traces, which are parabolas opening up." width="580" height="268" loading="lazy" />

**Example 2:** Draw some level curves of $z = y^2 - x^2$.

$$
L_c = \{ (x, y) \in \mathbb{R}^2 \mid y^2 - x^2 = c \}
$$

$$
c = 0 \quad \Rightarrow \quad y = \pm x \quad \text{(two lines)}
$$

$$
c = 1 \quad \Rightarrow \quad y = \pm\sqrt{x^2+1} \quad \text{(hyperbola opening up and down)}
$$

$$
c = -1 \quad \Rightarrow \quad x = \pm\sqrt{y^2+1} \quad \text{(hyperbola opening left and right)}
$$

The traces are parabolas that open **down** when $y$ is fixed and **up** when $x$ is fixed. The surface looks like a **saddle**.

<img src="/AppendixCalculusII/5.svg" alt="Level curves of y squared minus x squared, which are hyperbolas, next to its traces, which are parabolas opening down and up." width="770" height="268" loading="lazy" />

---

## Partial Derivatives

Take the derivative with respect to one variable and treat all the other variables as **constants**.

**Example 1:**

$$
f(u, v) = 3u^4 - v^3 + uv + 1
$$

$$
f_u = 12u^3 + v, \quad f_v = -3v^2 + u
$$

**Example 2:**

$$
f(x, y) = e^{xy} + x^2y + 3y + \cos(xy+x) + 8x + \frac{x+y}{x-y}
$$

$$
f_x = ye^{xy} + 2xy - (y+1)\sin(xy+x) + 8 - \frac{2y}{(x-y)^2}
$$

$$
f_y = xe^{xy} + x^2 + 3 - x\sin(xy+x) + \frac{2x}{(x-y)^2}
$$

**Example 3:**

$$
w = e^{xy}\ln(2x+3y+4z+5)
$$

$$
w_x = ye^{xy}\ln(2x+3y+4z+5) + \frac{2e^{xy}}{2x+3y+4z+5}
$$

### Higher Order Partial Derivatives

$$
f_{xx} = (f_x)_x = \frac{\partial^2 f}{\partial x^2}, \quad f_{xy} = (f_x)_y = \frac{\partial^2 f}{\partial y \ \partial x}
$$

$$
f_{yy} = (f_y)_y = \frac{\partial^2 f}{\partial y^2}, \quad f_{yx} = (f_y)_x = \frac{\partial^2 f}{\partial x \ \partial y}
$$

**Example:**

$$
f(x, y) = e^{xy}(x^2+y) - xy^3 + y
$$

$$
f_x = ye^{xy}(x^2+y) + 2xe^{xy} - y^3
$$

$$
f_{xx} = y\left( ye^{xy}(x^2+y) + 2xe^{xy} \right) + 2xye^{xy} + 2e^{xy}
$$

$$
f_y = xe^{xy}(x^2+y) + e^{xy} - 3xy^2 + 1
$$

$$
f_{yy} = x\left( xe^{xy}(x^2+y) + e^{xy} \right) + xe^{xy} - 6xy
$$

---

## Tangent Planes

The plane that touches the surface $z = f(x, y)$ at the point $(a, b)$ is:

$$
z = f(a, b) + f_x(a, b)(x-a) + f_y(a, b)(y-b)
$$

> **Note:** If we write the surface as $F(x, y, z) = f(x, y) - z = 0$, its gradient $\nabla F = (f_x, f_y, -1)$ is the **normal vector** of the plane.

**Example:** Find the tangent plane of $f(x, y) = \frac{x^2}{2} + y^3$ at $(1, 1)$.

$$
f(1, 1) = \frac{3}{2}, \quad f_x(1, 1) = x = 1, \quad f_y(1, 1) = 3y^2 = 3
$$

$$
z = \frac{3}{2} + 1(x-1) + 3(y-1) = x + 3y - \frac{5}{2}
$$

---

## Linearization

Close to the point $(a, b)$, the tangent plane is a good approximation of the function.

**Example 1:** Estimate $f(1.05, 0.95)$ for $f(x, y) = \frac{x^2}{2} + y^3$.

Take $(a, b) = (1, 1)$ and use the tangent plane from above:

$$
f(1.05, 0.95) \approx \frac{3}{2} + 1(1.05-1) + 3(0.95-1) = 1.40
$$

The exact value is about $1.4086$.

**Example 2:** Find the linearization of $f(x, y, z) = ze^x + xy^2 + 1$ near $(0, -1, 3)$.

With three variables we add one more term:

$$
L(x, y, z) = f(a, b, c) + f_x \cdot (x-a) + f_y \cdot (y-b) + f_z \cdot (z-c)
$$

$$
f(0, -1, 3) = 4, \quad f_x = ze^x + y^2 = 4, \quad f_y = 2xy = 0, \quad f_z = e^x = 1
$$

$$
L(x, y, z) = 4 + 4(x-0) + 0(y+1) + 1(z-3) = 1 + 4x + z
$$

---

## Directional Derivatives

The **gradient** is the vector of all partial derivatives:

$$
\nabla f = (f_x, f_y)
$$

The **directional derivative** is the rate of change of $f$ in the direction of a vector $\vec{v}$. Divide $\vec{v}$ by its length to get a **unit vector**, then take the dot product with the gradient:

$$
D_{\vec{v}} f = \nabla f \cdot \frac{\vec{v}}{\lVert \vec{v} \rVert}
$$

**Example 1:** Find the directional derivative of $f(x, y) = x^2y + y^3 + xy - 2$ at $P(1, -2)$ in the direction of $\vec{v} = (1, 3)$.

$$
\nabla f = (2xy + y, \ x^2 + 3y^2 + x) \quad \Rightarrow \quad \nabla f(1, -2) = (-6, 14)
$$

$$
\frac{\vec{v}}{\lVert \vec{v} \rVert} = \frac{(1, 3)}{\sqrt{1+9}} = \left( \frac{1}{\sqrt{10}}, \frac{3}{\sqrt{10}} \right)
$$

$$
D_{\vec{v}} f(1, -2) = (-6, 14) \cdot \left( \frac{1}{\sqrt{10}}, \frac{3}{\sqrt{10}} \right) = \frac{36}{\sqrt{10}}
$$

**Example 2:** Find the directional derivative of $f(x, y, z) = xyz^2$ at $(1, 2, -1)$ in the direction of $\vec{v} = (2, 1, -3)$.

**Step 1: Find the length of the direction vector**

$$
\lVert \vec{v} \rVert = \sqrt{2^2 + 1^2 + (-3)^2} = \sqrt{14}
$$

**Step 2: Calculate its unit vector**

$$
\frac{\vec{v}}{\lVert \vec{v} \rVert} = \left( \frac{2}{\sqrt{14}}, \frac{1}{\sqrt{14}}, \frac{-3}{\sqrt{14}} \right)
$$

**Step 3: Multiply the unit vector with the gradient vector**

$$
\nabla f = (yz^2, \ xz^2, \ 2xyz) \quad \Rightarrow \quad \nabla f(1, 2, -1) = (2, 1, -4)
$$

$$
D_{\vec{v}} f(1, 2, -1) = \frac{2 \cdot 2 + 1 \cdot 1 + (-4)(-3)}{\sqrt{14}} = \frac{17}{\sqrt{14}}
$$

---

## Maximum and Minimum Rate of Change

- The directional derivative is **largest** in the direction of the gradient $\nabla f$, and its value is $\lVert \nabla f \rVert$.
- The directional derivative is **smallest** in the direction of $-\nabla f$, and its value is $-\lVert \nabla f \rVert$.

**Example:** Find the maximum and minimum rate of change of $f(x, y) = x^2y + xy - 1$ at $P(1, -3)$.

$$
\nabla f = (2xy + y, \ x^2 + x) \quad \Rightarrow \quad \nabla f(1, -3) = (-9, 2)
$$

**Maximum:** in the direction $(-9, 2)$

$$
\nabla f \cdot \frac{\nabla f}{\lVert \nabla f \rVert} = \frac{(-9)^2 + 2^2}{\sqrt{81+4}} = \frac{85}{\sqrt{85}} = \sqrt{85}
$$

**Minimum:** in the direction $(9, -2)$

$$
-\lVert \nabla f \rVert = -\sqrt{85}
$$

---
