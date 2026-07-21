import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

import { getReviewById } from "../services/reviewService";

function ViewReview() {

    const { id } = useParams();

    const [review, setReview] = useState(null);

    useEffect(() => {

        loadReview();

    }, []);

    const loadReview = async () => {

        const data = await getReviewById(id);

        setReview(data);

    };

    if (!review) {

        return <h2 className="text-center mt-20">Loading...</h2>;

    }

    return (

        <>
            <Navbar />

            <div className="max-w-5xl mx-auto p-8">

                <div className="bg-white shadow-xl rounded-xl p-8">

                    <h1 className="text-3xl font-bold">

                        {review.title}

                    </h1>

                    <div className="mt-6">

                        <h3 className="font-semibold">

                            Language

                        </h3>

                        <p>

                            {review.language}

                        </p>

                    </div>

                    <div className="mt-6">

                        <h3 className="font-semibold">

                            Status

                        </h3>

                        <p>

                            {review.status}

                        </p>

                    </div>

                    <div className="mt-6">

                        <h3 className="font-semibold">

                            Description

                        </h3>

                        <p>

                            {review.description || "No description"}

                        </p>

                    </div>

                    <div className="mt-6">

                        <h3 className="font-semibold">

                            Code Snippet

                        </h3>

                        <pre className="bg-slate-900 text-green-400 rounded-lg p-5 overflow-auto">

                            {review.codeSnippet}

                        </pre>

                    </div>

                </div>

            </div>

        </>

    );

}

export default ViewReview;