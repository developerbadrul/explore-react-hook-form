import Field from "../components/Field";
import FieldSet from "../components/FieldSet";


const LoginForms = () => {
    return (
        <div className="flex flex-col justify-center items-center">
            <form>
                <FieldSet label="Enter Login Details">
                    <Field label="Email">
                        <input
                            className={`p-2 border box-border w-75 rounded-md`}
                            type="email"
                            name="email"
                            id="email"
                            placeholder="Enter email address"
                        />
                    </Field>
                    <Field label="Password">
                        <input
                            className={`p-2 border box-border w-75 rounded-md border-red-500"}`}
                            type="password"
                            name="password"
                            id="password"
                            placeholder="Enter Password"
                        />
                    </Field>
                    <Field>
                        <button className="text-md font-bold text-white cursor-pointer p-2 border rounded-lg bg-purple-500 m-auto">Login</button>
                    </Field>
                </FieldSet>
            </form>
        </div>
    );
};

export default LoginForms;