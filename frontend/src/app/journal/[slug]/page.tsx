import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getJournalBySlug,
  getOptimizedImageUrl,
  formatDate,
  hasImage,
} from "../../../../lib/api";

interface JournalDetailPageProps {
  params: {
    slug: string;
  };
}

export default async function JournalDetailPage({
  params,
}: JournalDetailPageProps) {
  const journal = await getJournalBySlug(params.slug);

  if (!journal) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="py-8">
          <Link
            href="/journal"
            className="text-gray-500 hover:text-gray-700 transition-colors duration-200 flex items-center"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            返回日志列表
          </Link>
        </nav>

        <article className="pb-20">
          {/* Article Header */}
          <header className="mb-12 text-center">
            {/* Tags */}
            {journal.tags && (
              <div className="mb-6">
                <span className="inline-block bg-gray-100 text-gray-600 text-sm px-4 py-2 rounded-full">
                  {journal.tags}
                </span>
              </div>
            )}

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-light text-gray-900 mb-6 leading-tight">
              {journal.title}
            </h1>

            {/* Date */}
            <time className="text-gray-500 text-lg">
              {formatDate(journal.publishedAt)}
            </time>

            <div className="h-px w-24 bg-gray-300 mx-auto mt-8"></div>
          </header>

          {/* Cover Image */}
          {hasImage(journal.cover_image) && (
            <div className="mb-12">
              <div className="aspect-[16/10] relative overflow-hidden rounded-lg">
                <Image
                  src={getOptimizedImageUrl(journal.cover_image, "large")}
                  alt={journal.cover_image?.alternativeText || journal.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
                  priority
                />
              </div>
            </div>
          )}

          {/* Article Content */}
          <div className="prose prose-lg prose-gray max-w-none">
            <div
              className="article-content"
              dangerouslySetInnerHTML={{
                __html: Array.isArray(journal.content)
                  ? journal.content
                      .map((block) => {
                        if (block.type === "paragraph") {
                          return (
                            "<p>" +
                            block.children.map((child) => child.text).join("") +
                            "</p>"
                          );
                        }
                        return "";
                      })
                      .join("")
                  : typeof journal.content === "string"
                  ? journal.content
                  : "",
              }}
            />
          </div>

          {/* Article Footer */}
          <footer className="mt-16 pt-8 border-t border-gray-100">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <div className="mb-4 sm:mb-0">
                <p className="text-gray-500 text-sm">
                  发布于 {formatDate(journal.publishedAt)}
                </p>
                {journal.updatedAt !== journal.publishedAt && (
                  <p className="text-gray-500 text-sm">
                    更新于 {formatDate(journal.updatedAt)}
                  </p>
                )}
              </div>

              {/* Share Buttons */}
              <div className="flex space-x-4">
                <button className="text-gray-400 hover:text-gray-600 transition-colors duration-200">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </button>
                <button className="text-gray-400 hover:text-gray-600 transition-colors duration-200">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                  </svg>
                </button>
              </div>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}
