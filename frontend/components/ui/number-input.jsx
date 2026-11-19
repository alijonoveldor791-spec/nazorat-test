// Son kiritishda boshlang'ich ortiqcha nollarni olib tashlab, holatga toza qiymat uzatadi.
export function NumberInput({ onChange, ...props }) {
  const handleChange = (event) => {
    const value = event.target.value;
    const normalized = value.replace(/^(-?)0+(?=\d)/, '$1');
    if (normalized !== value) event.target.value = normalized;
    onChange?.(event);
  };
  return <input {...props} type="number" onChange={handleChange} />;
}
