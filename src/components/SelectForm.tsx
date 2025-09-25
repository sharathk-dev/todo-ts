interface Props {
  list: number[];
  selectedValue?: number;
  onChange: (value?: number) => void;
  placeholder?: string;
}

const SelectForm = ({ list, selectedValue, onChange, placeholder = 'select value' }: Props) => {
  return (
    <div className="col">
      <select
        id="userSelect"
        className="form-select"
        aria-label={placeholder}
        onChange={e => {
          onChange(e.target.value ? parseInt(e.target.value) : undefined);
        }}
        defaultValue={selectedValue ?? ''}
      >
        <option value="">{placeholder}</option>
        {list.map(item => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectForm;
