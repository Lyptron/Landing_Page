/** Where the pointer is, in the element's own drawing units. */
export const localPoint = (element: SVGGraphicsElement, { clientX, clientY }: { clientX: number; clientY: number }) =>
  new DOMPoint(clientX, clientY).matrixTransform(element.getScreenCTM()!.inverse())
