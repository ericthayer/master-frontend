/** Links a form control to a CSS custom property (or property) on a target element. */
export function bindStyle(control, target, property, unit = '', output) {
    const apply = () => {
        const value = `${control.value}${unit}`;
        target.style.setProperty(property, value);
        if (output)
            output.value = value;
    };
    control.addEventListener('input', apply);
    apply();
}
