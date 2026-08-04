/**
 * Implement the classes etc. that are needed to solve the
 * exercise in this file. Do not forget to export the entities
 * you defined so they are available for the tests.
 */
/** When I am accessed like an array (because I'm an array), my {@link width} is indexed first and {@link height} last. */
export class Size extends Array {
  constructor(width = 80, height = 60) {
    super(2)
    this.resize(width, height)
  }

  resize(width, height) {
    this.width = width
    this.height = height
  }

  get width() {
    return this[0]
  }

  set width(value) {
    this[0] = value
  }

  get height() {
    return this[1]
  }

  set height(value) {
    this[1] = value
  }
}
/** When I am accessed like an array (because I'm an array), my {@link x} is indexed first and {@link y} last. */
export class Position extends Array {
  constructor(x = 0, y = 0) {
    super(2)
    this.move(x, y)
  }

  move(x, y) {
    this.x = x
    this.y = y
  }

  get x() {
    return this[0]
  }

  set x(value) {
    this[0] = value
  }

  get y() {
    return this[1]
  }

  set y(value) {
    this[1] = value
  }
}

export class ProgramWindow {
  constructor() {
    this.screenSize = new Size(800, 600)
    this.size = new Size()
    this.position = new Position()
  }
  /** @param {Size} newSize */
  resize(newSize) {
    if (newSize instanceof Size === false) throw new Error("newSize is not a Size.")
    this.size = this.#applyClipConstraints(newSize, this.position, ProgramWindow.minimumScreenSize)
    // this.move()
  }

  move(newPosition = this.position) {
    if (newPosition instanceof Position === false) throw new Error("newPosition is not a Position.")
    this.position = this.#applyClipConstraints(newPosition, this.size, ProgramWindow.minimumScreenPosition)
    // this.position = this.#withScreenPositionConstraints(newPosition)
  }
  /** Applies screen clipping constraints based on two array-like objects. */
  #applyClipConstraints(minimumVector, maximumVector, minimumValue) {
    return minimumVector.map((value, index) => {
      value = Math.max(minimumValue, value) // Constrain to minimum position.
      // adjust for clipping.
      const clipAdjustment = Math.min(this.screenSize[index] - (maximumVector[index] + value), 0)
      return value + clipAdjustment
    })
  }

  /** @readonly */
  static minimumScreenSize = 1
  /** @readonly */
  static minimumScreenPosition = 0
}

export function changeWindow(programWindow) {
  programWindow.resize(new Size(400, 300))
  programWindow.move(new Position(100, 150))
  return programWindow
}
