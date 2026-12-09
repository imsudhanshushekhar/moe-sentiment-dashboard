import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Spotlight from "@/components/Spotlight";
import DashboardClient from "@/components/DashboardClient";
import { getAllPosts, getExamPrepKaroPosts, isExamPrepKaro } from "@/lib/data";

export default function Home() {
  const examPrepKaroPosts = getExamPrepKaroPosts();
  const generalPosts = getAllPosts().filter((p) => !isExamPrepKaro(p));

  return (
    <>
      <Header />
      <main className="flex-1 mx-auto w-full max-w-7xl px-6 py-6 space-y-6">
        <Spotlight posts={examPrepKaroPosts} />
        <DashboardClient posts={generalPosts} />
      </main>
      <Footer />
    </>
  );
}
