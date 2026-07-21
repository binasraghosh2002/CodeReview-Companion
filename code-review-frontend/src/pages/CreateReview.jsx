import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

import Navbar from "../components/Navbar";
import ReviewForm from "../components/ReviewForm";

import { createReview } from "../services/reviewService";

function CreateReview() {

    const navigate = useNavigate();

    const handleCreate = async (data) => {

        try {

            await createReview(data);

            toast.success("Review created successfully!");

            setTimeout(() => {

                navigate("/dashboard");

            }, 1000);

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Failed to create review"
            );

        }

    };

    return (
        <>
            <ToastContainer />

            <Navbar />

            <div className="max-w-5xl mx-auto p-8">

                <h1 className="text-3xl font-bold mb-6">
                    Create Review
                </h1>

                <ReviewForm
                    onSubmit={handleCreate}
                    buttonText="Create Review"
                />

            </div>

        </>
    );

}

export default CreateReview;