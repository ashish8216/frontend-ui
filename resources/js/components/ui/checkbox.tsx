type CheckboxProps = {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
};

export function Checkbox({ checked, onCheckedChange }: CheckboxProps) {
    return (
        <input type="checkbox" checked={checked}
            onChange={
                (e) => onCheckedChange(e.target.checked)
            }
            className="rounded border-gray-300 text-green-600" />
    );
}
