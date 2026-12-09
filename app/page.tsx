import Footer from "@/components/Footer";
import DashboardClient from "@/components/DashboardClient";
import { getAllPosts, getExamPrepKaroPosts, isExamPrepKaro } from "@/lib/data";

export default function Home() {
  const examPrepKaroPosts = getExamPrepKaroPosts();
  const generalPosts = getAllPosts().filter((p) => !isExamPrepKaro(p));

  return (
    <>
      <DashboardClient posts={generalPosts} examPrepKaroPosts={examPrepKaroPosts} />
      <Footer />
    </>
  );
}
