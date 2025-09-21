import Link from "next/link";
import {
  HomeAnimation,
  AnimatedTitle,
  AnimatedSubtitle,
  AnimatedDivider,
  AnimatedCard,
  AnimatedQuote,
} from "@/components/HomeAnimation";

export default function Home() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <HomeAnimation>
          {/* Hero Section */}
          <div className="mb-16">
            <AnimatedTitle>
              The Stylist
              <br />
              <span className="italic">Coder</span>
            </AnimatedTitle>
            <AnimatedSubtitle>？？？</AnimatedSubtitle>
            <AnimatedDivider />
          </div>

          {/* Navigation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <AnimatedCard
              href="/journal"
              title="潮流日志"
              description="记录时尚灵感的瞬间，分享设计"
              linkText="探索更多"
              delay={0.1}
            />

            <AnimatedCard
              href="/work"
              title="作品集"
              description="展示技术与创意的结合"
              linkText="查看作品"
              delay={0.2}
            />
          </div>

          {/* Quote */}
          <AnimatedQuote>"刘佳俊是傻逼？yes"</AnimatedQuote>
        </HomeAnimation>
      </div>
    </div>
  );
}
