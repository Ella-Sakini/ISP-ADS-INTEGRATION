export function resolvePlacementSize(requested = { width: 300, height: 250 }, placementKey) {
  switch (placementKey) {
    case "isp_home_top_leaderboard":
      return { width: 728, height: 90, maxWidth: 728, maxHeight: 90 };
    case "article_sidebar_mrec":
    case "isp_inline_banner":
    case "zuree_native_feed":
    default:
      return {
        width: requested.width ?? requested.w ?? 300,
        height: requested.height ?? requested.h ?? 250,
        maxWidth: requested.width ?? requested.w ?? 300,
        maxHeight: requested.height ?? requested.h ?? 250,
      };
  }
}
