import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

import Navbar from "../components/Navbar";
import ReviewForm from "../components/ReviewForm";

import {
    getReviewById,
    updateReview
} from "../services/reviewService";

function EditReview() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [review, setReview] = useState(null);

    useEffect(() => {

        loadReview();

    }, []);

    const loadReview = async () => {

        try {

            const data = await getReviewById(id);

            setReview(data);

        }

        catch {

            toast.error("Unable to load review");

        }

    };

    const handleUpdate = async (data) => {

        try {

            await updateReview(id, data);

            toast.success("Review updated");

            setTimeout(() => {

                navigate("/dashboard");

            }, 1000);

        }

        catch {

            toast.error("Update failed");

        }

    };

    if (!review) {

        return <h2 className="text-center mt-20">Loading...</h2>;

    }

    return (

        <>
            <ToastContainer />

            <Navbar />

            <div className="max-w-5xl mx-auto p-8">

                <h1 className="text-3xl font-bold mb-6">

                    Edit Review

                </h1>

                <ReviewForm

                    defaultValues={review}

                    onSubmit={handleUpdate}

                    buttonText="Update Review"

                />

            </div>

        </>

    );

}

export default EditReview;