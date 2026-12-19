function FormInput({ label, type, placeholder, value, onChange, name}) {
    return (
        <div>
            <label className="mb-2 block font-medium text-slate-700">
                {label}
            </label>
            <input
                value={value}
                name={name}
                onChange={onChange}
                type={type}
                placeholder={placeholder}
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                required
            />
        </div>
    );
}

export default FormInput;