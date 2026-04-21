import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const fallbackCategory = {
  title: 'Freelance Category',
  description:
    'Explore top freelance opportunities, market trends, and practical tips to hire or get hired faster.',
  image: '/images/v1.jpg',
};

function buildArticleContent(categoryTitle) {
  return {
    intro:
      `The ${categoryTitle} space is growing quickly across freelance marketplaces. Clients now expect high quality, clear communication, and fast delivery from day one.`,
    points: [
      `Build a focused portfolio for ${categoryTitle} with 3 to 5 strong projects instead of many unfinished examples.`,
      'Define clear packages and timelines so clients understand deliverables before the project starts.',
      'Use milestone-based collaboration to keep work transparent and reduce revision cycles.',
      'Combine technical quality with business understanding to stand out from generic service providers.',
    ],
    closing:
      'Whether you are a freelancer or a client, strong project framing and communication are the key factors that turn opportunities into long-term collaborations.',
  };
}

export default function CategoryArticle() {
  const navigate = useNavigate();
  const location = useLocation();
  const category = location.state?.category || fallbackCategory;
  const article = buildArticleContent(category.title);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-teal-700 hover:text-teal-800 font-medium"
          >
            Back
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <article className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="h-64 md:h-80 overflow-hidden">
            <img
              src={category.image || fallbackCategory.image}
              alt={category.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 md:p-8">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold">
              Category Insight
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mt-4 mb-4">{category.title}</h1>
            <p className="text-gray-700 leading-7 mb-6">{category.description}</p>

            <h2 className="text-xl font-semibold text-gray-900 mb-3">Professional Overview</h2>
            <p className="text-gray-700 leading-7 mb-6">{article.intro}</p>

            <h3 className="text-lg font-semibold text-gray-900 mb-3">Best Practices</h3>
            <ul className="space-y-3 text-gray-700 leading-7 mb-6">
              {article.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-2 h-2 w-2 rounded-full bg-teal-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-7">{article.closing}</p>
          </div>
        </article>
      </main>
    </div>
  );
}
