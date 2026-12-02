function OptionGroup({ label, options, selected, onSelect, className }) {
  return (
    <fieldset className="product-options">
      <legend>{label}</legend>
      <div className={className ? `option-list ${className}` : 'option-list'}>
        {options.map(option => (
          <button type="button" key={option.value} aria-pressed={selected === option.value} onClick={() => onSelect(option.value)}>
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function ProductOptions({ product, size, setSize, variant, setVariant }) {
  return (
    <>
      {product.sizes?.length > 0 && <OptionGroup className="sheet-sizes" label="Sheet size" options={product.sizes.map(value => ({ value, label: value + ' cm' }))} selected={size} onSelect={setSize} />}
      {product.variants?.length > 0 && <OptionGroup label="Variant" options={product.variants.map(item => ({ value: item.id, label: item.name }))} selected={variant?.id} onSelect={setVariant} />}
    </>
  );
}

export function ProductSpecs({ specs }) {
  if (!specs || !Object.keys(specs).length) return null;
  return (
    <dl className="product-specs">
      {Object.entries(specs).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  );
}
