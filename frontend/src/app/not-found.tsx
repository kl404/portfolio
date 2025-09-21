import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="max-w-md mx-auto text-center px-4">
        <div className="mb-8">
          <h1 className="text-8xl font-playfair font-light text-gray-300 mb-4">
            404
          </h1>
          <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-4">
            页面未找到
          </h2>
          <p className="text-gray-600 leading-relaxed">
            抱歉，您访问的页面不存在或已被移动。
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors duration-300"
          >
            返回首页
          </Link>

          <div className="flex justify-center space-x-6 text-sm">
            <Link
              href="/journal"
              className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              潮流日志
            </Link>
            <Link
              href="/work"
              className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              作品集
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
