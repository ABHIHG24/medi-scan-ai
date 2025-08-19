import React from "react";
import { useNavigate } from "react-router-dom";

const Community = () => {
  const navigate = useNavigate();

  const cards = [
    {
      communityId: "community1",
      title: "Healthy Living",
      description:
        "Join our group of health enthusiasts to share tips on nutrition, exercise, and overall wellness for a balanced lifestyle.",
      image:
        "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80",
    },
    {
      communityId: "community2",
      title: "Mental Health Support",
      description:
        "A safe space to discuss mental health challenges, share experiences, and find supportive advice from peers.",
      image:
        "https://images.unsplash.com/photo-1591035897817-6f324bd3abde?auto=format&fit=crop&q=80",
    },
    {
      communityId: "community3",
      title: "Fitness & Workout",
      description:
        "Share your workout routines, training tips, and progress photos while motivating others to achieve their fitness goals.",
      image:
        "https://images.unsplash.com/photo-1583454110558-49e291d6b06b?auto=format&fit=crop&q=80",
    },
    {
      communityId: "community4",
      title: "Nutrition & Diet",
      description:
        "Explore and exchange healthy recipes, diet plans, and nutritional advice to support your personal health journey.",
      image:
        "https://images.unsplash.com/photo-1506807803488-8eafc1539b48?auto=format&fit=crop&q=80",
    },
    {
      communityId: "community5",
      title: "Medical Q&A",
      description:
        "Connect with healthcare professionals and community members to ask questions, discuss symptoms, and share expert insights.",
      image:
        "https://images.unsplash.com/photo-1576765607920-1b22ff04f32e?auto=format&fit=crop&q=80",
    },
  ];

  /*************  ✨ Codeium Command ⭐  *************/
  /**
   * Navigates to the AllChat page with the given community ID
   * @param {number} id - The ID of the community to join
   */
  /******  7322ddfa-7a25-4622-b209-a28dee1283b7  *******/ const handleJoinDiscussion =
    (id) => {
      navigate(`/AllChat/${id}`);
    };

  return (
    <div className="min-h-screen bg-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center text-primary mb-10">
          Community Discussions
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.communityId}
              className="bg-white shadow-lg rounded-lg overflow-hidden transition-transform transform hover:scale-105"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-800">
                  {card.title}
                </h2>
                <p className="text-gray-600 mt-2">{card.description}</p>
                <button
                  onClick={() => handleJoinDiscussion(card.communityId)}
                  className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                >
                  Join Discussion
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
