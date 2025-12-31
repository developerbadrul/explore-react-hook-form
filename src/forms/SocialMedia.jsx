import { useFieldArray, useFormContext } from "react-hook-form";
import Field from "../components/Field";

const SocialMedia = () => {
    const { register, control, formState: { errors } } = useFormContext();

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'socials',
        rules: {
            minLength: {
                value: 1,
                message: "At least one social media is required"
            }
        }
    })


    // console.log(fields);
    // console.log(errors?.socials);

    return (
        <>
            {
                fields.map((field, index) => (
                    <div key={field.id} className="flex gap-2 items-center">
                        <Field label="Social Name" error={errors?.socials?.[index]?.name}>
                            <input
                                {...register(`socials.${index}.name`, {
                                    required: "Mandatory Field"
                                })}
                                className={`p-2 border box-border w-full rounded-md ${errors?.socials?.[index]?.name
                                    ? "border-red-500"
                                    : "border-gray-300"}`}
                                placeholder="Facebook"
                            />
                        </Field>

                        <Field label="Social URL" error={errors?.socials?.[index]?.url}>
                            <input
                                {...register(`socials.${index}.url`, {
                                    required: "Mandatory Field"
                                })}
                                className={`p-2 border box-border w-full rounded-md ${errors?.socials?.[index]?.url ? "border-red-500" : "border-gray-300"}`}
                                placeholder="https://facebook.com/..."
                            />
                        </Field>


                        <div className="flex">
                            <button
                                type="button"
                                disabled={fields.length === 1}
                                onClick={() => remove(index)}
                                className={`m-5 px-3 py-1 rounded text-white ${fields.length === 1
                                    ? "bg-gray-300 cursor-not-allowed"
                                    : "bg-red-500 hover:bg-red-600"
                                    }`}
                            >
                                −
                            </button>

                            {errors?.socials?.root && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.socials.root.message}
                                </p>
                            )}


                            <button
                                type="button"
                                onClick={() => append({ name: "", url: "" })}
                                className="m-5 px-4 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                            >
                                +
                            </button>
                        </div>


                    </div>
                ))
            }
        </>
    );
};

export default SocialMedia;