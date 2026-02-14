# Game Physics

- Integration techniques:
  - Euler's Method
    - Best for rigid bodies
  - Runge-Kutta Method
  - Varlet Integration

- Time is discrete in computers (may be our universe too? Planck time?)

## Euler Integration

- **Integration performed in finite, discrete time steps**

## Verlet Integration

- The bigger picture is that you don't store velocity but rather `curPos` and `oldPos`.
- Also make sure that `deltaTime` is either constant through all frames or is just `1`. You can see why you need it to be constant it vai derivation
