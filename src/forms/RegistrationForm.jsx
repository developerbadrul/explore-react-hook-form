import { FormProvider, useForm } from "react-hook-form";
import FieldSet from "../components/FieldSet";
import Field from "../components/Field";
import SocialMedia from "./SocialMedia";

const RegistrationForm = () => {

    const methods = useForm({
        defaultValues: {
            socials: [{ name: "", url: "" }],
        },
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = methods;

    const submitForm = formData => console.log(formData);

    return (
        <div className="flex flex-col justify-center items-center">
            <FormProvider {...methods}>
                <form className="w-3/12" onSubmit={handleSubmit(submitForm)}>
                    <FieldSet label="Enter Personal Info" >
                        <Field label="Select Your Picture" error={errors.picture}>
                            <input
                                {...register('picture', {
                                    required: "Picture is required"
                                })}
                                className={`bg-emerald-400 border-2 p-3 rounded-2xl font-bold ${errors.picture ? "border-red-600" : "border-gray-400"}`}
                                type="file"
                                id="picture"
                            />
                        </Field>
                        <Field label="Email" error={errors.email}>
                            <input
                                {...register('email', {
                                    required: "Email is required."
                                })}
                                className={`p-2 border box-border w-full rounded-md ${errors.email
                                    ? "border-red-500"
                                    : "border-gray-200"
                                    }`}
                                type="email"
                                id="email"
                                placeholder="Enter email address"
                            />
                        </Field>
                        <Field label="Password" error={errors.password}>
                            <input
                                {...register('password', {
                                    required: "Password is required.",
                                    minLength: {
                                        value: 8,
                                        message: "Your password must be at least 8 characters.",
                                    }
                                })}
                                className={`p-2 border box-border w-full rounded-md ${errors.password
                                    ? "border-red-500"
                                    : "border-gray-200"
                                    }`}
                                type="password"
                                id="password"
                                placeholder="Enter Password"
                            />
                        </Field>
                        <Field label="Confirm Password" error={errors.confirmPassword}>
                            <input
                                {...register('confirmPassword', {
                                    required: "Confirm Password required",
                                    minLength: {
                                        value: 8,
                                        message: "Your password must be at least 8 characters"
                                    },
                                    validate: (value, formValues) => value === formValues.password || "Passwords do not match"
                                })}
                                className={`p-2 border box-border w-full rounded-md ${errors.confirmPassword
                                    ? "border-red-500"
                                    : "border-gray-200"
                                    }`}
                                type="password"
                                id="confirmPassword"
                                placeholder="Enter Confirm password"
                            />
                        </Field>
                        <Field label="Full Name" error={errors.fname}>
                            <input
                                {...register("fname", {
                                    required: "Full Name is required.",
                                })}
                                className={`p-2 border box-border min-w-full rounded-md ${errors.fname
                                    ? "border-red-500"
                                    : "border-gray-200"
                                    }`}
                                type="text"
                                name="fname"
                                id="fname"
                                placeholder="Enter Full Name"
                            />
                        </Field>

                        <FieldSet label="Social Media Handle">
                            <SocialMedia />
                        </FieldSet>

                        <Field>
                            <button className="text-md text-white cursor-pointer p-2 border rounded-lg bg-purple-500 m-auto">
                                Register
                            </button>
                        </Field>
                    </FieldSet>
                </form>
            </FormProvider>
        </div>
    );
};

export default RegistrationForm;