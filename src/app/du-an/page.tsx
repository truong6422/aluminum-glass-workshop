import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectGalleryGrid } from "@/components/projects/project-gallery-grid";

export const metadata: Metadata = {
  title: "Công trình",
  description:
    "Ảnh công trình cửa nhôm Owin, cửa lùa kính, tủ bếp inox cánh kính do Chức Window thi công tại Thái Bình.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Công trình"
        title="Đã lắp, đã bàn giao"
        description="Ảnh chụp trực tiếp tại công trình sau khi lắp đặt xong. Lọc theo hạng mục để xem nhanh phần bạn quan tâm."
      />

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-10 lg:pb-32">
        <ProjectGalleryGrid />
      </section>
    </>
  );
}
