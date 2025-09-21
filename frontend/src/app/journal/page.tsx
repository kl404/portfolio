import { getJournals } from "../../../lib/api";
import { JournalGrid } from "@/components/JournalGrid";

export default async function JournalPage() {
  const journals = await getJournals();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-playfair font-light text-gray-900 mb-6">
            潮流日志
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            记录时尚灵感的瞬间，分享设计美学的思考
          </p>
          <div className="h-px w-24 bg-gray-300 mx-auto mt-8"></div>
        </div>

        {/* Journal Grid with Animation */}
        <JournalGrid journals={journals} />
      </div>
    </div>
  );
}
