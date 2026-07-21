import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

import Navbar from "../components/Navbar";
import ReviewCard from "../components/ReviewCard";

import {
    getAllReviews,
    deleteReview
} from "../services/reviewService";

function Dashboard() {

    const [reviews, setReviews] = useState([]);

    const [page, setPage] = useState(0);

    const [totalPages, setTotalPages] = useState(0);

    const [language, setLanguage] = useState("");

    const [status, setStatus] = useState("");

    const [keyword, setKeyword] = useState("");

    const [sortBy, setSortBy] = useState("createdAt");

    const [direction, setDirection] = useState("desc");

    const loadReviews = async () => {

        try {

            const response = await getAllReviews(
                page,
                5,
                sortBy,
                direction,
                language,
                status,
                keyword
            );

            setReviews(response.content);
            setTotalPages(response.totalPages);

        }

        catch (error) {

            toast.error("Failed to load reviews");

        }

    };

    useEffect(() => {

        loadReviews();

    }, [page, language, status, keyword, sortBy, direction]);

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this review?")) {

            return;

        }

        try {

            await deleteReview(id);

            toast.success("Review deleted");

            loadReviews();

        }

        catch {

            toast.error("Delete failed");

        }

    };

    return (

        <>
            <ToastContainer />

            <Navbar />

            <div className="max-w-7xl mx-auto p-8">

                <div className="flex justify-between items-center mb-8">

                    <h1 className="text-3xl font-bold">

                        My Reviews

                    </h1>

                    <Link

                        to="/reviews/create"

                        className="bg-blue-600 text-white px-5 py-2 rounded-lg"

                    >

                        + Create Review

                    </Link>

                </div>

                <div className="grid md:grid-cols-4 gap-4 mb-8">

                    <input

                        placeholder="Search..."

                        className="border rounded-lg p-2"

                        value={keyword}

                        onChange={(e) => setKeyword(e.target.value)}

                    />

                    <input

                        placeholder="Language"

                        className="border rounded-lg p-2"

                        value={language}

                        onChange={(e) => setLanguage(e.target.value)}

                    />

                    <select

                        className="border rounded-lg p-2"

                        value={status}

                        onChange={(e) => setStatus(e.target.value)}

                    >

                        <option value="">All Status</option>

                        <option value="PENDING">Pending</option>

                        <option value="IN_PROGRESS">In Progress</option>

                        <option value="COMPLETED">Completed</option>

                    </select>

                    <select

                        className="border rounded-lg p-2"

                        value={direction}

                        onChange={(e) => setDirection(e.target.value)}

                    >

                        <option value="desc">Newest</option>

                        <option value="asc">Oldest</option>

                    </select>

                </div>

                <div className="grid gap-6">

                    {

                        reviews.length === 0 ?

                            (

                                <div className="text-center text-gray-500">

                                    No reviews found

                                </div>

                            )

                            :

                            (

                                reviews.map((review) => (

                                    <ReviewCard

                                        key={review.id}

                                        review={review}

                                        onDelete={handleDelete}

                                    />

                                ))

                            )

                    }

                </div>

                <div className="flex justify-center gap-3 mt-10">

                    <button

                        disabled={page === 0}

                        onClick={() => setPage(page - 1)}

                        className="bg-gray-200 px-4 py-2 rounded"

                    >

                        Previous

                    </button>

                    <span className="font-semibold">

                        {page + 1} / {totalPages || 1}

                    </span>

                    <button

                        disabled={page + 1 >= totalPages}

                        onClick={() => setPage(page + 1)}

                        className="bg-gray-200 px-4 py-2 rounded"

                    >

                        Next

                    </button>

                </div>

            </div>

        </>

    );

}

export default Dashboard;