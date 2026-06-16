import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";
import { ProfilePreviewCard } from "@/components/ProfilePreviewCard";

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="Supabase接続後は、is_public=true のプロフィールだけを未ログインでも表示します。"
        eyebrow={`/u/${slug}`}
        title="公開プロフィール"
      />
      <div className="mx-auto max-w-xl">
        <ProfilePreviewCard />
      </div>
    </Container>
  );
}
