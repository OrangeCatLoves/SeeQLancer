import BugAnalysisPage from "./bugAnalysisPage";

export default async function Page({
  params,
}: {
  params: Promise<{ bugId: string }>;
}) {
  const { bugId } = await params;
  return <BugAnalysisPage bugId={bugId} />;
}
