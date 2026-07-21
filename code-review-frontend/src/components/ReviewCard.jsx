import { Link } from "react-router-dom";

function ReviewCard({ review, onDelete }) {

    const getStatusColor = (status) => {

        switch (status) {

            case "PENDING":
                return "bg-yellow-100 text-yellow-700";

            case "IN_PROGRESS":
                return "bg-blue-100 text-blue-700";

            case "COMPLETED":
                return "bg-green-100 text-green-700";

            default:
                return "bg-gray-100 text-gray-700";
        }

    };

    return (

        <div className="bg-white rounded-xl shadow-md p-6">

            <div className="flex justify-between items-center">

                <h2 className="text-xl font-semibold">

                    {review.title}

                </h2>

                <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(review.status)}`}
                >

                    {review.status}

                </span>

            </div>

            <p className="text-gray-500 mt-2">

                {review.language}

            </p>

            <p className="mt-4 line-clamp-3">

                {review.description}

            </p>

            <div className="flex gap-3 mt-6">

                <Link
                    to={`/reviews/${review.id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    View
                </Link>

                <Link
                    to={`/reviews/edit/${review.id}`}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Edit
                </Link>

                <button
                    onClick={() => onDelete(review.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                >
                    Delete
                </button>

            </div>

        </div>

    );

}

export default ReviewCard;