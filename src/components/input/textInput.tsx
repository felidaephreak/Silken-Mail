export function TextInput({label, placeholder, inputKey}: {label: string, placeholder: string, inputKey:string}) {
  // Text input component
  return ( 
    <div>
            <label className="block mb-2.5 text-sm font-medium text-heading">{label}</label>
            <input name={inputKey} type="text" id="first_name" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder={placeholder}required />
        </div>
  )}