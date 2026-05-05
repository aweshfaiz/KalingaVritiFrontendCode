import FullPostFeed from "../FullPostFeed";

type FeedType = "photos" | "videos" | "thoughts";

export default async function PostFeedPage({
  params,
}: {
  params: Promise<{ type: FeedType }>;
}) {
  const { type } = await params;

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="font-semibold text-lg mb-4 capitalize">
        All {type}
      </h2>

      <FullPostFeed type={type} limit={8} />
    </div>
  );
}
