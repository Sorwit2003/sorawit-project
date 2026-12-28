function AuthField({ label, error, ...props }) {
    return (
      <label className="mb-7 block text-left text-[#75716b]">
        {label}
        <input
          {...props}
          className={`mt-1 w-full rounded-lg border bg-white px-4 py-2.5 text-[#26231e] ${error ? "border-red-500" : "border-[#dad6d1]"}`}
        />
        {error && <span className="text-sm text-red-600">{error}</span>}
      </label>
    );
  }
  
  export default AuthField;