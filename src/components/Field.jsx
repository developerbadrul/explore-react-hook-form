import { getChildId } from "../utils";

const Field = ({ label, children, htmlFor, error }) => {
    const id = htmlFor ?? getChildId(children)
    // console.log(children, "children in component");

    return (
        <div className="flex flex-col items-start justify-start mt-2 p-0 w-full mr-2">
            {label && id && <label htmlFor={id}>{label}</label>}
            {children}
            {error && <div className="text-red-500">{error.message}</div>}
        </div>
    );
};


export default Field;