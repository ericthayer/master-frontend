/** Links a form control to a CSS custom property (or property) on a target element. */
export function bindStyle(
  control: HTMLInputElement | HTMLSelectElement,
  target: HTMLElement,
  property: string,
  unit = '',
  output?: HTMLOutputElement,
): void {
  const apply = (): void => {
    const value = `${control.value}${unit}`;
    target.style.setProperty(property, value);
    if (output) output.value = value;
  };
  control.addEventListener('input', apply);
  apply();
}
