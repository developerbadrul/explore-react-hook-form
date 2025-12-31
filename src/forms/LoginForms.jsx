import { useForm } from "react-hook-form";
import Field from "../components/Field";
import FieldSet from "../components/FieldSet";
import { ROLE_PRESETS } from "./defaultValue";


const LoginForms = () => {

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        setError,
    } = useForm();
    const onSubmit = data => {

        const user = {
            email: "hello@gmail.com",
            password: "12345678"
        }

        const found = data.email === user.email && data.password === user.password;
        if (!found) {
            setError("root.random", {
                message: `User with email '${data.email}' is not found`,
                type: "random"
            })
            return
        }

        console.log(data);

    }

    const isDev = import.meta.env.VITE_APP_ENV === "development"

    const handleRoleChange = e => {
        const role = e.target.value;

        if (!role) return

        const preset = ROLE_PRESETS[role];

        if (isDev && preset) {
            setValue("email", preset.email, { shouldValidate: true })
            setValue("password", preset.password, { shouldValidate: true })
        }
    }

    return (
        <div className="flex flex-col justify-center items-center">
            <form className="w-3/12" onSubmit={handleSubmit(onSubmit)}>
                <FieldSet label="Enter Login Details">
                    {isDev && <Field label="Select Role">
                        <select
                            {...register("role", {
                                required: "Role is Required"
                            })}
                            id="role"
                            className="p-2 border rounded-md w-full"
                            onChange={handleRoleChange}
                        >
                            <option value="">Select role</option>
                            <option value="admin">Admin</option>
                            <option value="student">Student</option>
                            <option value="teacher">Teacher</option>
                        </select>
                    </Field>}
                    <Field label="Email" error={errors.email}>
                        <input
                            {...register("email", {
                                required: "Email is Required"
                            })}
                            className={`p-2 border box-border w-75 rounded-md ${errors.email ? "border-red-600" : "border-gray-200"}`}
                            type="email"
                            id="email"
                            placeholder="Enter email address"
                        />
                    </Field>
                    <Field label="Password" error={errors.password}>
                        <input
                            {...register("password",
                                {
                                    required: "Password is required.",
                                    minLength: {
                                        value: 8,
                                        message: "Your password must be at least 8 characters."
                                    }

                                })}
                            className={`p-2 border box-border w-75 rounded-md ${errors.password ? "border-red-600" : "border-gray-200"}`}
                            type="password"
                            id="password"
                            placeholder="Enter Password"
                        />
                    </Field>
                    <p className="text-red-600 font-bold m-1 p-1">{errors?.root?.random?.message}</p>
                    <Field>
                        <button className="text-md font-bold text-white cursor-pointer p-2 border rounded-lg bg-purple-500 m-auto">Login</button>
                    </Field>
                </FieldSet>
            </form>
        </div>
    );
};

export default LoginForms;