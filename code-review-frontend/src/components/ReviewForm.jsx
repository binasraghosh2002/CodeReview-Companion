import { useForm } from "react-hook-form";

function ReviewForm({
    onSubmit,
    defaultValues = {},
    buttonText
}) {

    const {

        register,

        handleSubmit,

        formState: { errors }

    } = useForm({

        defaultValues

    });

    return (

        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 bg-white shadow-lg rounded-xl p-8"
        >

            <div>

                <label className="block mb-2">

                    Title

                </label>

                <input

                    className="w-full border rounded-lg px-4 py-2"

                    {...register("title", {

                        required: "Title is required"

                    })}

                />

                <p className="text-red-500">

                    {errors.title?.message}

                </p>

            </div>

            <div>

                <label className="block mb-2">

                    Programming Language

                </label>

                <input

                    className="w-full border rounded-lg px-4 py-2"

                    {...register("language", {

                        required: "Language is required"

                    })}

                />

                <p className="text-red-500">

                    {errors.language?.message}

                </p>

            </div>

            <div>

                <label className="block mb-2">

                    Code Snippet

                </label>

                <textarea

                    rows={10}

                    className="w-full border rounded-lg px-4 py-2 font-mono"

                    {...register("codeSnippet", {

                        required: "Code is required"

                    })}

                />

                <p className="text-red-500">

                    {errors.codeSnippet?.message}

                </p>

            </div>

            <div>

                <label className="block mb-2">

                    Description

                </label>

                <textarea

                    rows={4}

                    className="w-full border rounded-lg px-4 py-2"

                    {...register("description")}

                />

            </div>

            {defaultValues.status !== undefined && (

                <div>

                    <label className="block mb-2">

                        Status

                    </label>

                    <select

                        className="w-full border rounded-lg px-4 py-2"

                        {...register("status")}

                    >

                        <option value="PENDING">

                            PENDING

                        </option>

                        <option value="IN_PROGRESS">

                            IN_PROGRESS

                        </option>

                        <option value="COMPLETED">

                            COMPLETED

                        </option>

                    </select>

                </div>

            )}

            <button

                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"

            >

                {buttonText}

            </button>

        </form>

    );

}

export default ReviewForm;