"use client";
import * as React from "react";
import { Button } from "../Button/index.js";
/** Load additional results when the sentinel appears or the user requests more. */
export const InfiniteScroll = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    hasMore: boolean;
    loading?: boolean;
    loadMore: () => void;
  }
>(function InfiniteScroll(
  { children, hasMore, loading, loadMore, ...props },
  ref,
) {
  const childCount = React.Children.count(children);
  const sentinel = React.useRef<HTMLButtonElement>(null);
  const latest = React.useRef(loadMore);
  React.useEffect(() => {
    latest.current = loadMore;
  }, [loadMore]);
  React.useEffect(() => {
    if (
      !hasMore ||
      loading ||
      !sentinel.current ||
      typeof IntersectionObserver === "undefined"
    )
      return;
    const watch = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        watch.disconnect();
        latest.current();
      }
    });
    watch.observe(sentinel.current);
    return () => watch.disconnect();
  }, [hasMore, loading, childCount]);
  return (
    <div {...props} ref={ref}>
      {children}
      {hasMore && (
        <Button ref={sentinel} onClick={loadMore} loading={loading}>
          Load more
        </Button>
      )}
    </div>
  );
});
export type InfiniteScrollProps = React.ComponentPropsWithoutRef<
  typeof InfiniteScroll
>;
