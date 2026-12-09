import { ComposeBox } from "./ComposeBox";
import { FeedHeader } from "./FeedHeader";
import { PostList } from "./PostList";

export function FeedContent() {
  return (
    <div className="mx-auto w-full max-w-[760px] px-10 pb-20 pt-[34px]">
      <FeedHeader />
      <ComposeBox />
      <PostList />
    </div>
  );
}
