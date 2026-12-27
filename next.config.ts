import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Project pages used numeric ids before they had slugs.
  redirects: async () => [
    { source: "/project", destination: "/#work", permanent: false },
    ...Object.entries({
      1: "/#work",
      2: "/project/rush-hour",
      3: "/#work",
      4: "/project/holyann-explore",
      5: "/project/video-summarization",
      6: "/#work",
    }).map(([id, destination]) => ({
      source: `/project/${id}`,
      destination,
      permanent: false,
    })),
  ],
};

export default nextConfig;
