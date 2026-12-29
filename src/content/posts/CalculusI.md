---
title: Calculus I
author: Onur Onel
description: "Introduction to Calculus I"
---

## Functions and Roots

A **function** gives exactly one output $f(x)$ for each input $x$.

- The **roots** are the inputs where $f(x) = 0$. The graph meets the x-axis there.
- The **y-intercept** is the output $f(0)$. The graph meets the y-axis there.

The roots of a quadratic $ax^2 + bx + c$ with $a \neq 0$ come from the **quadratic formula**:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

**Example 1:** Find the y-intercept and the roots of $f(x) = x^2 - 5x + 6$.

$$
f(0) = 6
$$

$$
x = \frac{5 \pm \sqrt{25 - 24}}{2} = \frac{5 \pm 1}{2} \quad \Rightarrow \quad x = 2, \ x = 3
$$

**Example 2:** Divide $g(x) = x^4 - 10x^3 + 35x^2 - 50x + 24$ by $f(x) = x^2 - 5x + 6$ and find the roots of $g(x)$.

Polynomial division leaves no remainder:

$$
\frac{x^4 - 10x^3 + 35x^2 - 50x + 24}{x^2 - 5x + 6} = x^2 - 5x + 4
$$

Now factor both quadratics:

$$
g(x) = (x^2 - 5x + 6)(x^2 - 5x + 4) = (x-2)(x-3)(x-1)(x-4)
$$

Therefore the roots of $g(x)$ are $1$, $2$, $3$ and $4$.

### Comparing $\sin(x)$ and $x$

This inequality is useful in limit proofs. The two sides are equal only at $x = 0$:

$$
|\sin(x)| \leq |x|
$$

- If $|x| > 1$, then $|\sin(x)| \leq 1 < |x|$.
- If $0 < |x| \leq 1$, draw the angle $x$ in the unit circle. $|x|$ is the length of the arc and $|\sin(x)|$ is the vertical height. The straight height is shorter than the arc.

---

## Inverse Functions

The **inverse** of a function takes the output back to the input. It exists only if two different inputs never give the same output:

$$
y = f(x) \quad \Leftrightarrow \quad x = f^{-1}(y)
$$

To find it, solve $y = f(x)$ for $x$.

**Example:** Find the inverse of the hyperbolic sine function.

$$
\sinh(x) = \frac{e^x - e^{-x}}{2}
$$

**Step 1: Turn it into a quadratic**

Multiply $2y = e^x - e^{-x}$ by $e^x$:

$$
(e^x)^2 - 2y \cdot e^x - 1 = 0
$$

**Step 2: Solve for $e^x$**

$$
e^x = \frac{2y \pm \sqrt{4y^2 + 4}}{2} = y \pm \sqrt{y^2+1}
$$

**Step 3: Choose the sign**

Since $\sqrt{y^2+1} > |y|$, the minus sign gives a negative number, but $e^x$ is always positive. Only the plus sign works:

$$
x = \sinh^{-1}(y) = \ln\left( y + \sqrt{y^2+1} \right)
$$

> **Note:** SageMath returns both solutions. The one with the minus sign has to be rejected, because the logarithm of a negative number is not a real number.

---

## Limits

The **limit** of $f(x)$ as $x$ approaches $a$ is the number $L$ that $f(x)$ gets close to when $x$ gets close to $a$:

$$
\lim_{x \to a} f(x) = L
$$

The value at $x = a$ does not matter. The function may not even be defined there.

> **Note:** If putting $x = a$ into a fraction gives $\frac{0}{0}$, try to factor and cancel first.

**Example:**

$$
\lim_{x \to 5} \frac{x^2-25}{x-5} = \lim_{x \to 5} \frac{(x-5)(x+5)}{x-5} = \lim_{x \to 5} (x+5) = 10
$$

---

## Epsilon-Delta Definition

This definition makes "gets close to" exact. $\lim_{x \to a} f(x) = L$ means that for every $\varepsilon > 0$ there is a $\delta > 0$ such that:

$$
0 < |x-a| < \delta \quad \Rightarrow \quad |f(x)-L| < \varepsilon
$$

- $\varepsilon$ is how close $f(x)$ must be to $L$.
- $\delta$ is how close $x$ must be to $a$ to make that happen.

<img src="/AppendixCalculusI/1.svg" alt="Graph of y = f(x) through the point (a, L). A vertical band from a minus delta to a plus delta and a horizontal band from L minus epsilon to L plus epsilon cross at that point, and the curve stays inside the horizontal band while x is inside the vertical band." width="440" height="310" loading="lazy" />

To find $\delta$, start from $|f(x)-L| < \varepsilon$ and work back to $|x-a|$.

> **Note:** $\delta$ can depend on $\varepsilon$, but it can never depend on $x$.

**Example 1:** Show that $\lim_{x \to 1} \left( -\frac{2x}{3} + \frac{1}{3} \right) = -\frac{1}{3}$.

$$
\left| -\frac{2x}{3} + \frac{1}{3} + \frac{1}{3} \right| = \left| -\frac{2}{3}(x-1) \right| = \frac{2}{3}|x-1| < \varepsilon
$$

$$
|x-1| < \frac{3\varepsilon}{2}
$$

Therefore $\delta = \frac{3\varepsilon}{2}$ works.

**Example 2:** Show that $\lim_{x \to 0} x^2 = 0$.

$$
|x^2| < \varepsilon \quad \Leftrightarrow \quad |x| < \sqrt{\varepsilon}
$$

Therefore $\delta = \sqrt{\varepsilon}$ works.

**Example 3:** Show that $\lim_{x \to 2} x^2 = 4$.

$$
|x^2-4| = |x+2| \cdot |x-2| < \varepsilon
$$

**Step 1: Control the extra factor**

$|x+2|$ depends on $x$, so it cannot be part of $\delta$. Take $\delta \leq 1$ to keep $x$ close to $2$:

$$
|x-2| < 1 \quad \Rightarrow \quad 1 < x < 3 \quad \Rightarrow \quad 3 < x+2 < 5
$$

**Step 2: Choose $\delta$**

Now $|x+2| < 5$, so it is enough to have $5|x-2| \leq \varepsilon$:

$$
\delta = \min\left\{ 1, \frac{\varepsilon}{5} \right\}
$$

> **Note:** The minimum is necessary. If $\varepsilon$ is large, $\frac{\varepsilon}{5}$ alone is greater than $1$ and Step 1 is no longer true.

**Example 4:** Show that $\lim_{x \to 5} \frac{x^2-25}{x-5} = 10$.

For $x \neq 5$ the fraction equals $x + 5$:

$$
|x+5-10| = |x-5| < \varepsilon
$$

Therefore $\delta = \varepsilon$ works.

**Example 5:** Show that $\lim_{x \to 3} \frac{1}{x} = \frac{1}{3}$.

$$
\left| \frac{1}{x} - \frac{1}{3} \right| = \frac{|3-x|}{|3x|} = \frac{|x-3|}{3|x|} < \varepsilon
$$

**Step 1: Control the extra factor**

Take $\delta \leq \frac{1}{2}$ to keep $x$ away from $0$:

$$
|x-3| < \frac{1}{2} \quad \Rightarrow \quad \frac{5}{2} < x < \frac{7}{2} \quad \Rightarrow \quad \frac{15}{2} < 3x < \frac{21}{2}
$$

**Step 2: Choose $\delta$**

Since $3|x| > \frac{15}{2}$, the fraction is smaller than $\frac{2}{15}|x-3|$:

$$
\delta = \min\left\{ \frac{1}{2}, \frac{15\varepsilon}{2} \right\}
$$

**Example 6:** Show that $\lim_{x \to 0} 2\sin(2x) = 0$.

Use $|\sin(t)| \leq |t|$ with $t = 2x$:

$$
|2\sin(2x)| \leq 2 \cdot |2x| = 4|x| < \varepsilon
$$

Therefore $\delta = \frac{\varepsilon}{4}$ works.

### Showing That a Number Is Not the Limit

Find **one** $\varepsilon$ for which no $\delta$ works.

**Example:** Show that $\lim_{x \to 0} (x+1) \neq 2$.

Choose $\varepsilon = \frac{1}{2}$. If the limit were $2$, every $x$ close enough to $0$ would satisfy:

$$
|x+1-2| = |x-1| < \frac{1}{2} \quad \Leftrightarrow \quad \frac{1}{2} < x < \frac{3}{2}
$$

For every $\delta > 0$ there are negative numbers between $-\delta$ and $0$, and they are not in this interval. No $\delta$ works, so the limit is not $2$.

---

## Derivatives

### Average Rate of Change

The **average rate of change** is the total change divided by the length of the interval. For a moving object it is the **average speed**:

$$
\text{average speed} = \frac{\text{total distance}}{\text{total time}}
$$

**Example:** Someone walks from A to B and returns along the same path. The whole walk takes 6 hours. The speed is 4 km/h going north or south, 3 km/h going east and 6 km/h going west. How long is the path from A to B?

**Step 1: Find the average speed for a part of length $d$**

It is walked at speed $r_1$ one way and at speed $r_2$ on the way back:

$$
r = \frac{2d}{\frac{d}{r_1} + \frac{d}{r_2}} = \frac{2r_1r_2}{r_1+r_2}
$$

$$
\text{north and south:} \quad \frac{2 \cdot 4 \cdot 4}{4+4} = 4, \quad \text{east and west:} \quad \frac{2 \cdot 3 \cdot 6}{3+6} = 4
$$

**Step 2: Find the length of the path**

The average speed is 4 km/h in every direction, so the total distance is $4 \cdot 6 = 24$ km. Therefore the path is **12 km** long.

> **Note:** The time from A to B alone is not known. It is between $\frac{12}{6} = 2$ hours if the path only goes west and $\frac{12}{3} = 4$ hours if it only goes east.

### Definition

The **derivative** is the rate of change at one point. Take the average rate of change on $[x, x+h]$ and let $h$ go to 0:

$$
f^{\prime}(x) = \frac{dy}{dx} = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$

$f^{\prime}(a)$ is the **slope** of the tangent line at $x = a$.

### Rules

| Rule | Derivative |
| :---: | :---: |
| Power Rule | $\frac{d}{dx} \, x^n = nx^{n-1}$ |
| Product Rule | $(fg)^{\prime} = f^{\prime}g + fg^{\prime}$ |
| Quotient Rule | $\left( \frac{f}{g} \right)^{\prime} = \frac{f^{\prime}g - fg^{\prime}}{g^2}$ |
| Chain Rule | $\frac{d}{dx} \, f(g(x)) = f^{\prime}(g(x)) \cdot g^{\prime}(x)$ |

| Function | Derivative |
| :---: | :---: |
| $\sin(x)$ | $\cos(x)$ |
| $\cos(x)$ | $-\sin(x)$ |
| $\tan(x)$ | $\sec^2(x)$ |
| $e^x$ | $e^x$ |
| $\ln(x)$ | $\frac{1}{x}$ |
| $\arctan(x)$ | $\frac{1}{1+x^2}$ |

**Example 1:** Find the slope of the tangent line to $y = \tan(x)$ at $x = \frac{\pi}{4}$.

$$
\frac{dy}{dx} = \sec^2(x) = \frac{1}{\cos^2(x)}
$$

$$
\frac{1}{\cos^2\left( \frac{\pi}{4} \right)} = \frac{1}{\left( \frac{\sqrt{2}}{2} \right)^2} = \frac{4}{2} = 2
$$

**Example 2:** Find the slope of the tangent line to $y = \frac{x^2-5x+4}{x^2-1}$ at $x = 2$.

Use the **Quotient Rule**:

$$
\frac{dy}{dx} = \frac{(2x-5)(x^2-1) - (x^2-5x+4)(2x)}{(x^2-1)^2} = \frac{5x^2-10x+5}{(x^2-1)^2}
$$

At $x = 2$ the slope is:

$$
\frac{5(2)^2 - 10(2) + 5}{(2^2-1)^2} = \frac{5}{9}
$$

**Example 3:** Find the derivative of $f(x) = \ln(\tan(x) + \sec(x))$.

**Step 1: Write it with sine and cosine**

$$
f(x) = \ln\left( \frac{\sin(x)}{\cos(x)} + \frac{1}{\cos(x)} \right) = \ln\left( \frac{1+\sin(x)}{\cos(x)} \right)
$$

**Step 2: Differentiate the inside with the Quotient Rule**

$$
\frac{\cos^2(x) + (1+\sin(x))\sin(x)}{\cos^2(x)} = \frac{\cos^2(x) + \sin^2(x) + \sin(x)}{\cos^2(x)} = \frac{1+\sin(x)}{\cos^2(x)}
$$

**Step 3: Use the Chain Rule**

$$
f^{\prime}(x) = \frac{\cos(x)}{1+\sin(x)} \cdot \frac{1+\sin(x)}{\cos^2(x)} = \frac{1}{\cos(x)} = \sec(x)
$$

### Hyperbolic Functions

$$
\sinh(x) = \frac{e^x - e^{-x}}{2}, \quad \cosh(x) = \frac{e^x + e^{-x}}{2}
$$

The derivative of $e^{-x}$ is $-e^{-x}$, so each one is the derivative of the other:

$$
\frac{d}{dx} \sinh(x) = \cosh(x), \quad \frac{d}{dx} \cosh(x) = \sinh(x)
$$

> **Note:** Unlike $\cos(x)$, the derivative of $\cosh(x)$ has no minus sign.

**Example:** Simplify $\frac{e^{2x}-1}{2} \cdot \frac{1}{e^x}$ and find its derivative.

$$
\frac{e^{2x}-1}{2} \cdot \frac{1}{e^x} = \frac{e^x - e^{-x}}{2} = \sinh(x)
$$

Therefore the derivative is $\cosh(x)$.

---

## L'Hôpital's Rule

If a limit has the form $\frac{0}{0}$ or $\frac{\infty}{\infty}$, take the derivative of the top and the bottom separately:

$$
\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f^{\prime}(x)}{g^{\prime}(x)}
$$

This works if the limit on the right exists or is infinite. It also works for $x \to \infty$ and $x \to -\infty$.

**Example 1:** The form is $\frac{\infty}{\infty}$, so use the rule twice:

$$
\lim_{x \to \infty} x^2e^{-x} = \lim_{x \to \infty} \frac{x^2}{e^x} = \lim_{x \to \infty} \frac{2x}{e^x} = \lim_{x \to \infty} \frac{2}{e^x} = 0
$$

**Example 2:** As $x \to -\infty$ the bottom $e^x$ goes to $0$, so the form is $\frac{\infty}{0}$ and the rule is **not allowed**. Both $x^2$ and $e^{-x}$ go to infinity, and so does their product:

$$
\lim_{x \to -\infty} x^2e^{-x} = \infty
$$

---

## Maximum and Minimum Values

A **critical point** is a point where $f^{\prime}(x) = 0$ or $f^{\prime}(x)$ does not exist. A continuous function on a closed interval $[a, b]$ always has a maximum and a minimum. They are at the **critical points** or at the **endpoints**:

1. Find the critical points inside the interval.
2. Calculate $f(x)$ at the critical points and at both endpoints.
3. The largest value is the maximum and the smallest value is the minimum.

**Example:** Find the maximum and minimum of $g(x) = x^3 - 9x^2 + 23x - 15$ on $\left[ \frac{1}{2}, \frac{11}{2} \right]$.

**Step 1: Find the critical points**

$$
g^{\prime}(x) = 3x^2 - 18x + 23 = 0
$$

$$
x = \frac{18 \pm \sqrt{48}}{6} = 3 \pm \frac{2\sqrt{3}}{3}
$$

**Step 2: Calculate the values**

This form makes the critical points easier:

$$
g(x) = (x-3)^3 - 4(x-3) = (x-3)\left( (x-3)^2 - 4 \right)
$$

$$
g\left( 3 + \frac{2\sqrt{3}}{3} \right) = \frac{2\sqrt{3}}{3} \left( \frac{4}{3} - 4 \right) = -\frac{16\sqrt{3}}{9}
$$

| $x$ | $g(x)$ | |
| :---: | :---: | :---: |
| $\frac{1}{2}$ | $-\frac{45}{8} = -5.625$ | Minimum |
| $3 - \frac{2\sqrt{3}}{3} \approx 1.845$ | $\frac{16\sqrt{3}}{9} \approx 3.079$ | |
| $3 + \frac{2\sqrt{3}}{3} \approx 4.155$ | $-\frac{16\sqrt{3}}{9} \approx -3.079$ | |
| $\frac{11}{2}$ | $\frac{45}{8} = 5.625$ | Maximum |

Therefore the maximum is $\frac{45}{8}$ and the minimum is $-\frac{45}{8}$. Both are at the endpoints.

---

## Optimization

Write the quantity as a function of **one** variable, find the interval of possible values, then find the maximum or minimum on that interval.

**Example 1:** A rectangular area is built against a long wall with 60 m of fence on the other three sides. The two sides that touch the wall must be at least 2 m long. What is the largest possible area?

<img src="/AppendixCalculusI/2.svg" alt="Rectangle with a wall along the top. The two sides that touch the wall are labelled x and the side opposite the wall is labelled 60 minus 2x." width="420" height="220" loading="lazy" />

**Step 1: Write the area with one variable**

$$
A(x) = x(60-2x) = 60x - 2x^2, \quad 2 \leq x \leq 30
$$

**Step 2: Find the critical point**

$$
A^{\prime}(x) = 60 - 4x = 0 \quad \Rightarrow \quad x = 15
$$

**Step 3: Compare the values**

$$
A(2) = 112, \quad A(15) = 450, \quad A(30) = 0
$$

Therefore the largest area is **450 m²**, with sides of 15 m and 30 m.

**Example 2:** Between 0°C and 30°C, the volume of 1 kg of water in cm³ is approximately:

$$
V(T) = 999.87 - 0.06426T + 0.0085043T^2 - 0.0000679T^3
$$

At what temperature is the water most dense?

The mass does not change, so the density is largest when the volume is **smallest**:

$$
V^{\prime}(T) = -0.06426 + 0.0170086T - 0.0002037T^2 = 0
$$

The quadratic formula gives $T \approx 3.97$ and $T \approx 79.53$. Only the first one is in the interval:

$$
V(0) = 999.87, \quad V(3.97) \approx 999.74, \quad V(30) \approx 1003.76
$$

Therefore the water is most dense at about **3.97°C**.

---

## Curve Sketching

| Sign | Meaning |
| :---: | :---: |
| $f^{\prime}(x) > 0$ | Increasing |
| $f^{\prime}(x) < 0$ | Decreasing |
| $f^{\prime\prime}(x) > 0$ | Concave up |
| $f^{\prime\prime}(x) < 0$ | Concave down |

- An **inflection point** is a point where the concavity changes.
- **Second Derivative Test:** If $f^{\prime}(c) = 0$, then $f^{\prime\prime}(c) > 0$ means a local minimum and $f^{\prime\prime}(c) < 0$ means a local maximum.
- The line $y = L$ is a **horizontal asymptote** if $f(x) \to L$ as $x \to \infty$ or $x \to -\infty$.

**Example:** Sketch the graph of $y = x^2e^{-x}$.

**Step 1: Intercepts**

$e^{-x}$ is never $0$, so $y = 0$ only when $x = 0$. The only intercept is $(0, 0)$.

**Step 2: Increasing and decreasing**

$$
\frac{dy}{dx} = 2xe^{-x} - x^2e^{-x} = e^{-x}(2x-x^2) = 0 \quad \Rightarrow \quad x = 0, \ x = 2
$$

| Interval | $(-\infty, 0)$ | $(0, 2)$ | $(2, \infty)$ |
| :---: | :---: | :---: | :---: |
| Test point | $x = -1$ | $x = 1$ | $x = 3$ |
| $\frac{dy}{dx}$ | $-3e < 0$ | $\frac{1}{e} > 0$ | $-\frac{3}{e^3} < 0$ |
| Graph | Decreasing | Increasing | Decreasing |

There is a local minimum at $(0, 0)$ and a local maximum at $\left( 2, \frac{4}{e^2} \right)$.

**Step 3: Second derivative**

$$
\frac{d^2y}{dx^2} = -e^{-x}(2x-x^2) + e^{-x}(2-2x) = e^{-x}(x^2-4x+2)
$$

At $x = 0$ it is $2 > 0$ and at $x = 2$ it is $-\frac{2}{e^2} < 0$, which confirms the minimum and the maximum.

**Step 4: Concavity**

$$
x^2 - 4x + 2 = 0 \quad \Rightarrow \quad x = \frac{4 \pm \sqrt{8}}{2} = 2 \pm \sqrt{2}
$$

| Interval | $(-\infty, 2-\sqrt{2})$ | $(2-\sqrt{2}, 2+\sqrt{2})$ | $(2+\sqrt{2}, \infty)$ |
| :---: | :---: | :---: | :---: |
| Test point | $x = 0$ | $x = 2$ | $x = 4$ |
| $\frac{d^2y}{dx^2}$ | $2 > 0$ | $-\frac{2}{e^2} < 0$ | $\frac{2}{e^4} > 0$ |
| Graph | Concave up | Concave down | Concave up |

The concavity changes twice, so the inflection points are at $x = 2 - \sqrt{2} \approx 0.586$ and $x = 2 + \sqrt{2} \approx 3.414$.

**Step 5: Asymptotes**

Both limits are in the section above. As $x \to \infty$ the function goes to $0$, so $y = 0$ is a horizontal asymptote on the right side. As $x \to -\infty$ it goes to infinity. The function is defined for every $x$, so there is no vertical asymptote.

**Step 6: Graph**

<img src="/AppendixCalculusI/3.svg" alt="Graph of y equals x squared times e to the minus x. It falls to a minimum at the origin, rises to a maximum of 4 over e squared at x = 2, then falls toward the x-axis. The inflection points at 2 minus root 2 and 2 plus root 2 are marked." width="470" height="300" loading="lazy" />

---

## Related Rates

Two quantities that change with time are connected by an equation. Take the derivative of the equation with respect to $t$ and use the **Chain Rule**, then put in the known values.

> **Note:** Put in the numbers only after taking the derivative.

**Example:** Air fills a spherical balloon at $36\pi \ \text{cm}^3/\text{s}$. How fast does its surface area grow when the radius is 3 cm?

$$
V = \frac{4\pi r^3}{3}, \quad A = 4\pi r^2
$$

**Step 1: Find $\frac{dr}{dt}$ from the volume**

$$
\frac{dV}{dt} = 4\pi r^2 \cdot \frac{dr}{dt} \quad \Rightarrow \quad 36\pi = 4\pi(3)^2 \cdot \frac{dr}{dt} \quad \Rightarrow \quad \frac{dr}{dt} = 1 \ \text{cm/s}
$$

**Step 2: Find $\frac{dA}{dt}$**

$$
\frac{dA}{dt} = 8\pi r \cdot \frac{dr}{dt} = 8\pi(3)(1) = 24\pi \ \text{cm}^2/\text{s}
$$

---

## Differential Equations

A **differential equation** contains a function and its derivatives. The **general solution** has a constant $C$, and an **initial condition** gives the value of $C$. To check a solution, put it back into the equation. The methods for solving them are in [Calculus II](/posts/calculusii/#differential-equations).

**Example 1:** $x \cdot \frac{dy}{dx} = y$ with $y(1) = 1$

The general solution is $y = Cx$, and $y(1) = 1$ gives $C = 1$. Check $y = x$:

$$
x \cdot \frac{dy}{dx} = x \cdot 1 = x = y
$$

**Example 2:** $\frac{dy}{dx} = xy$ with $y(0) = 1$

The general solution is $y = Ce^{x^2/2}$, and $y(0) = 1$ gives $C = 1$. Check $y = e^{x^2/2}$:

$$
\frac{dy}{dx} = x \cdot e^{x^2/2} = xy
$$

**Example 3:** $\frac{dy}{dx} = y^2 + 1$ with $y(0) = 0$

SageMath gives the general solution as $\arctan(y) = x + C$, which means $y = \tan(x + C)$. The initial condition gives $C = 0$. Check $y = \tan(x)$ for $-\frac{\pi}{2} < x < \frac{\pi}{2}$:

$$
\frac{dy}{dx} = \sec^2(x) = \tan^2(x) + 1 = y^2 + 1
$$

**Example 4:** $\left( \frac{dy}{dx} \right)^2 + (x+y)\frac{dy}{dx} + xy = 0$

Factor the left side:

$$
\left( \frac{dy}{dx} + x \right)\left( \frac{dy}{dx} + y \right) = 0
$$

One of the factors must be $0$, so there are two families of solutions:

$$
\frac{dy}{dx} = -x \quad \Rightarrow \quad y = -\frac{x^2}{2} + C
$$

$$
\frac{dy}{dx} = -y \quad \Rightarrow \quad y = Ce^{-x}
$$

---

## Sums and Series

These formulas give the sum of the first $n$ terms:

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \quad \sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}
$$

$$
\sum_{k=1}^{n} k^3 = \frac{n^2(n+1)^2}{4}, \quad \sum_{k=1}^{n} k^4 = \frac{n^5}{5} + \frac{n^4}{2} + \frac{n^3}{3} - \frac{n}{30}
$$

**Why the first one is true:** For $n = 1$ both sides are $1$. If the formula is true for $n$, add the next number $n + 1$:

$$
\frac{n(n+1)}{2} + (n+1) = \frac{(n+1)(n+2)}{2}
$$

This is the same formula for $n + 1$, so it is true for every $n \geq 1$. This is called **proof by induction**.

An **infinite sum** is the limit of the finite sums as $n \to \infty$. The convergence tests are in [Calculus II](/posts/calculusii/#series).

**Example 1:** Each term is half of the previous one, and the sum gets closer and closer to $2$:

$$
\sum_{k=0}^{n} \frac{1}{2^k} = \frac{2^{n+1}-1}{2^n} = 2 - \frac{1}{2^n} \quad \Rightarrow \quad \sum_{k=0}^{\infty} \frac{1}{2^k} = 2
$$

**Example 2:** Each term cancels part of the next one:

$$
\sum_{k=1}^{n} \frac{1}{k^2+k} = \sum_{k=1}^{n} \left( \frac{1}{k} - \frac{1}{k+1} \right) = 1 - \frac{1}{n+1} = \frac{n}{n+1}
$$

$$
\sum_{k=1}^{\infty} \frac{1}{k^2+k} = \lim_{n \to \infty} \frac{n}{n+1} = 1
$$

> **Note:** This sum must start at $k = 1$. At $k = 0$ the term is $\frac{1}{0}$, which is not defined.

**Example 3:** The terms go to $0$, but the sum still grows without a limit. This is the [p-series](/posts/calculusii/#p-series-test) with $p = 1$:

$$
\sum_{k=1}^{\infty} \frac{1}{k} = \infty
$$

Therefore the series is **divergent**.

---

## Riemann Sums

The **definite integral** is the signed area between the graph and the x-axis. Area above the axis is added and area below the axis is subtracted.

Cut $[a, b]$ into $n$ rectangles of equal width $\frac{b-a}{n}$. The **Right-Hand Rule** takes the height of each rectangle at its right side:

$$
\int_{a}^{b} f(x) \, dx = \lim_{n \to \infty} \frac{b-a}{n} \sum_{i=1}^{n} f\left( a + i \cdot \frac{b-a}{n} \right)
$$

**Example:** Use the Right-Hand Rule to find the integral.

$$
\int_{-1}^{3} (x^2-1) \, dx
$$

<img src="/AppendixCalculusI/4.svg" alt="Graph of y = x squared minus 1 from x = -1 to x = 3 with eight right-hand rectangles. The region below the x-axis from -1 to 1 is marked minus and the region above it from 1 to 3 is marked plus." width="440" height="350" loading="lazy" />

**Step 1: Set up the sum**

The width is $\frac{3-(-1)}{n} = \frac{4}{n}$:

$$
\lim_{n \to \infty} \frac{4}{n} \sum_{i=1}^{n} \left( \left( -1 + \frac{4i}{n} \right)^2 - 1 \right)
$$

**Step 2: Simplify the terms**

$$
\left( -1 + \frac{4i}{n} \right)^2 - 1 = \frac{16i^2}{n^2} - \frac{8i}{n} = \frac{8}{n} \left( \frac{2i^2}{n} - i \right)
$$

$$
\lim_{n \to \infty} \frac{32}{n^2} \left( \frac{2}{n} \sum_{i=1}^{n} i^2 - \sum_{i=1}^{n} i \right)
$$

**Step 3: Use the summation formulas**

$$
\lim_{n \to \infty} \frac{32}{n^2} \left( \frac{2}{n} \cdot \frac{n(n+1)(2n+1)}{6} - \frac{n(n+1)}{2} \right)
$$

$$
= \lim_{n \to \infty} \frac{32}{n^2} \left( \frac{2n^2+3n+1}{3} - \frac{n^2+n}{2} \right)
$$

**Step 4: Take the limit**

$$
\lim_{n \to \infty} \left( \frac{64}{3} + \frac{32}{n} + \frac{32}{3n^2} - 16 - \frac{16}{n} \right) = \frac{64}{3} - 16 = \frac{16}{3}
$$

---

## Definite Integrals

An **antiderivative** of $f(x)$ is a function $F(x)$ with $F^{\prime}(x) = f(x)$. The **Fundamental Theorem of Calculus** says that for a continuous function we can use it instead of a Riemann sum:

$$
\int_{a}^{b} f(x) \, dx = \Big[ F(x) \Big]_{a}^{b} = F(b) - F(a)
$$

| Function | Antiderivative |
| :---: | :---: |
| $x^n$, $n \neq -1$ | $\frac{x^{n+1}}{n+1}$ |
| $\sin(x)$ | $-\cos(x)$ |
| $\cos(x)$ | $\sin(x)$ |
| $\frac{1}{1+x^2}$ | $\arctan(x)$ |
| $\tan(x)$ | $-\ln \lvert \cos(x) \rvert$ |

> **Note:** Simplify the function before looking for an antiderivative.

**Example 1:** Use $2\sin(t)\cos(t) = \sin(2t)$ with $t = \frac{x}{2}$:

$$
\int_{0}^{\pi/2} 2\sin\left( \frac{x}{2} \right)\cos\left( \frac{x}{2} \right) dx = \int_{0}^{\pi/2} \sin(x) \, dx
$$

$$
= \Big[ -\cos(x) \Big]_{0}^{\pi/2} = 0 - (-1) = 1
$$

**Example 2:** Move the constant outside the integral:

$$
\int_{-1}^{1} \frac{2}{1+x^2} \, dx = \Big[ 2\arctan(x) \Big]_{-1}^{1} = \frac{\pi}{2} + \frac{\pi}{2} = \pi
$$

**Example 3:** Factor and cancel. This is allowed because $x = 4$ is not in $[2, 3]$:

$$
\int_{2}^{3} \frac{x^2-5x+4}{x-4} \, dx = \int_{2}^{3} \frac{(x-4)(x-1)}{x-4} \, dx = \int_{2}^{3} (x-1) \, dx
$$

$$
= \left[ \frac{x^2}{2} - x \right]_{2}^{3} = \frac{3}{2} - 0 = \frac{3}{2}
$$

**Example 4:** Use $\ln(a^b) = b\ln(a)$. Here $\ln(41)$ is a constant:

$$
\int_{0}^{1/\sqrt{\ln(41)}} \ln(41^x) \, dx = \ln(41) \int_{0}^{1/\sqrt{\ln(41)}} x \, dx
$$

$$
= \ln(41) \left[ \frac{x^2}{2} \right]_{0}^{1/\sqrt{\ln(41)}} = \ln(41) \cdot \frac{1}{2\ln(41)} = \frac{1}{2}
$$

---

## Area Between Curves

Integrate the top curve minus the bottom curve:

$$
A = \int_{a}^{b} (\text{top} - \text{bottom}) \, dx
$$

**Example:** Find the area between $y = \sin(x)$ and $y = -\sin(x)$ for $0 \leq x \leq \pi$.

$$
A = \int_{0}^{\pi} \left( \sin(x) - (-\sin(x)) \right) dx = \int_{0}^{\pi} 2\sin(x) \, dx
$$

$$
= \Big[ -2\cos(x) \Big]_{0}^{\pi} = 2 + 2 = 4
$$

---

## Volumes

Rotate a region around a line and cut the solid **perpendicular** to that line. If the region touches the line, each slice is a full **disk** with radius $r$:

$$
V = \pi \int_{a}^{b} r^2 \, dx
$$

If there is a space between the region and the line, each slice is a **washer** with a hole. Subtract the inner radius:

$$
V = \pi \int_{a}^{b} \left( r_o^2 - r_i^2 \right) dx
$$

For a vertical line, use $y$ instead of $x$. The shell method and more examples are in [Calculus II](/posts/calculusii/#volumes).

> **Note:** Square each radius first, then subtract. $r_o^2 - r_i^2$ is not the same as $(r_o - r_i)^2$.

**Example 1:** Rotate the region between $y = \sin(x)$ and $y = -\sin(x)$, $0 \leq x \leq \pi$, around $y = -1$.

<img src="/AppendixCalculusI/5.svg" alt="Region between y = sin x and y = -sin x from 0 to pi, above the dashed line y = -1. The distance from the line to the top curve is 1 + sin x and the distance to the bottom curve is 1 - sin x." width="440" height="255" loading="lazy" />

The radii are measured from $y = -1$:

$$
r_o = 1 + \sin(x), \quad r_i = 1 - \sin(x)
$$

$$
r_o^2 - r_i^2 = \left( 1 + 2\sin(x) + \sin^2(x) \right) - \left( 1 - 2\sin(x) + \sin^2(x) \right) = 4\sin(x)
$$

$$
V = \pi \int_{0}^{\pi} 4\sin(x) \, dx = \pi \Big[ -4\cos(x) \Big]_{0}^{\pi} = 8\pi
$$

**Example 2:** Rotate the region between $y = \arctan(x^2)$ and the x-axis, $0 \leq x \leq 1$, around the y-axis.

<img src="/AppendixCalculusI/6.svg" alt="Region under y = arctan(x squared) from x = 0 to x = 1, which reaches the height pi over 4. At height y the outer radius is 1 and the inner radius is the square root of tan y." width="400" height="290" loading="lazy" />

**Step 1: Find the radii**

The slices are horizontal, so write the curve as $x$ in terms of $y$:

$$
y = \arctan(x^2) \quad \Rightarrow \quad x^2 = \tan(y) \quad \Rightarrow \quad x = \sqrt{\tan(y)}
$$

The region is between the curve and the line $x = 1$, so $r_o = 1$ and $r_i = \sqrt{\tan(y)}$. The height goes from $y = 0$ to $y = \arctan(1) = \frac{\pi}{4}$.

**Step 2: Find the volume**

$$
V = \pi \int_{0}^{\pi/4} \left( 1 - \tan(y) \right) dy = \pi \Big[ y + \ln(\cos(y)) \Big]_{0}^{\pi/4}
$$

$$
= \pi \left( \frac{\pi}{4} + \ln\left( \frac{1}{\sqrt{2}} \right) \right) = \frac{\pi^2}{4} - \frac{\pi\ln(2)}{2} \approx 1.379
$$

> **Note:** The integral $\pi \int_{0}^{\pi/4} \tan(y) \, dy = \pi\ln(\sqrt{2})$ is the volume of the bowl **above** the curve. The two volumes together fill the cylinder $\pi(1)^2 \cdot \frac{\pi}{4} = \frac{\pi^2}{4}$.

**Example 3:** A **torus** has the shape of a doughnut. Find its volume when the circle $(x-2)^2 + y^2 = 1$ is rotated around the y-axis.

<img src="/AppendixCalculusI/7.svg" alt="Circle of radius 1 centered at (2, 0) next to the y-axis. The inner radius goes from the y-axis to the left side of the circle and the outer radius goes to the right side." width="460" height="290" loading="lazy" />

**Step 1: Find the radii**

$$
(x-2)^2 = 1 - y^2 \quad \Rightarrow \quad x = 2 \pm \sqrt{1-y^2}
$$

$$
r_o = 2 + \sqrt{1-y^2}, \quad r_i = 2 - \sqrt{1-y^2}
$$

**Step 2: Subtract the squares**

$$
r_o^2 - r_i^2 = \left( 5 + 4\sqrt{1-y^2} - y^2 \right) - \left( 5 - 4\sqrt{1-y^2} - y^2 \right) = 8\sqrt{1-y^2}
$$

**Step 3: Find the volume**

$$
V = 8\pi \int_{-1}^{1} \sqrt{1-y^2} \, dy
$$

The integral is the area of half a circle with radius 1, which is $\frac{\pi}{2}$:

$$
V = 8\pi \cdot \frac{\pi}{2} = 4\pi^2
$$
