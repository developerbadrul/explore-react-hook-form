import { useForm } from "react-hook-form";
import Field from "../components/Field";
import FieldSet from "../components/FieldSet";


const LoginForms = () => {

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        setError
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

    // console.log(watch('password'));



    return (
        <div className="flex flex-col justify-center items-center">
            <form onSubmit={handleSubmit(onSubmit)}>
                <FieldSet label="Enter Login Details">
                    <Field label="Email" error={errors.email}>
                        <input
                            {...register("email", {
                                required: "Email is Required"
                            })}
                            className={`p-2 border box-border w-75 rounded-md ${errors.email ? "border-red-600" : "border-gray-200"}`}
                            type="email"
                            name="email"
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
                            name="password"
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