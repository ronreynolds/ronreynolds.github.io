# Math stuff
## Trig
### Generalized Pythagorean Equation
this formula works for ALL 2-dimensional planer (i.e., Euclidean) triangles; not just those containing a 90-degree angle (tho we use that one here).

**given**: a triangle with an angle **C** with adjacent sides **a** and **b** and opposite side **c**.

1. bisect side **b** (or **a**) at a right angle with line passing thru opposite angle
   * we choose to bisect a side other than c so we don't bisect angle **C** 
   * the conventional form leaves **C** as the unknown angle so the form is similar to the classic **a**² + **b**² = **c**², where **c** is the hypotenuse of the triangle; i.e., the side opposite the right angle
1. label this new line **x** and the divided parts of **b** as **y** and **z**
   * **y** + **z** = **b**
1. from the basic Pythagorean we can state the following:
   * **x**² + **z**² = **c**²
   * **x**² + **y**² = **a**²
1. we can eliminate **x**² easily by combining the above equations
   * **x**² = **c**² - **z**² = **a**² - **y**²
1. isolating **c**²
   * **c**² = **a**² - **y**² + **z**²
1. removing one of the parts of **b** (since **y** + **z** = **b** then **z** = **b** - **y**)
   * **c**² = **a**² - **y**² + (**b** - **y**)²
1. expanding (**b** - **y**)²
   * **c**² = **a**² - **y**² + **b**² - 2 **b** **y** + **y**²
1. remove the **y**² terms (since -**y**² + **y**² = 0)
   * **c**² = **a**² + **b**² - 2 **b** **y**
1. from SOH-CAH-TOA (Sin = Op/Hyp; Cos = Adj/Hyp; Tan = Op/Adj) we can state
   * cos(**C**) = **y**/**a**
   * multiply both sides by **a** gives **a** cos(**C**) = **y**
1. substitute for **y** in the previous equation...
   * **c**² = **a**² + **b**² - 2 **b** **a** cos(**C**)
   * ∎ QED :)

## Geometry 
### Polygons
#### Regular Polygons
regular polygons are inscribed within a circle of radius **R** with equal side length **s** such that each side also spans an arc of equal angle **Θ**

we can easily calculate the length of **s** via the [Generalized Pythagorean](#generalized-pythagorean-equation), **c**² = **a**² + **b**² - 2 **a** **b** cos(**Θ**) where **c** is the side opposite the angle **Θ** (aka, **s**).  since the triangle is inscribed within a circle of radius **R** we also know both **a** and **b** = **R**

so...
* **c**² = **a**² + **b**² - 2 **a** **b** cos(**Θ**); **c** = **s**, **a** = **b** = **R**
* **s**² = **R**² + **R**² - 2 **R** **R** cos(**Θ**) = 2**R**²- 2**R**² cos(**Θ**) = **R**² (2 - 2 cos(**Θ**))
* **s** = √(**R**² (2 - 2 cos(**Θ**))) = **R**√(2 - 2 cos(Θ))

##### Pentagon
* **Θ** = 360/5 = 72° (2π/5 radians)
* **s** = **R** √(2 - 2 cos(72°))
   * cos(72°) = (-1+√(5))/4 (see [this](https://www.quora.com/How-can-I-get-the-fraction-value-of-cos-72) on exact value of cos(72°))
* **s** = **R** √(2 - 2(-1+√(5))/4)
* **s** ≅ **R** × 1.17557

##### Hexagon
* **Θ** = 360/6 = 60°
* **s** = **R** √(2 - 2 * cos(60°)) = **R** * √(2 - 2 * 0.5) = **R** * √(1) = **R**