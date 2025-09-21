import Image from "next/image";
import { getWorks, getOptimizedImageUrl, hasImage } from "../../../lib/api";

export default async function WorkPage() {
  const works = await getWorks();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-playfair font-light text-gray-900 mb-6">
            作品集
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            展示技术与创意的结合
          </p>
          <div className="h-px w-24 bg-gray-300 mx-auto mt-8"></div>
        </div>

        {/* Works Grid */}
        {works.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {works.map((work) => (
              <div
                key={work.id}
                className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
              >
                {/* Thumbnail */}
                <div className="aspect-[16/10] relative overflow-hidden">
                  {hasImage(work.thumbnail) ? (
                    <Image
                      src={getOptimizedImageUrl(work.thumbnail, "large")}
                      alt={work.thumbnail?.alternativeText || work.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <svg
                        className="w-16 h-16 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* Title */}
                  <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors duration-300">
                    {work.title}
                  </h2>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {work.description}
                  </p>

                  {/* Project Link */}
                  {work.project_url && (
                    <a
                      href={work.project_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-900 hover:text-gray-700 font-medium transition-colors duration-300"
                    >
                      <span className="mr-2">查看项目</span>
                      <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h3 className="text-xl font-playfair text-gray-600 mb-2">
              暂无作品展示
            </h3>
            <p className="text-gray-500">精彩作品即将上线，敬请期待...</p>
          </div>
        )}
      </div>
    </div>
  );
}
