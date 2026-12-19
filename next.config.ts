import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	pageExtensions: ["ts", "mdx", "tsx"],
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "*.spotifycdn.com",
			},
			{
				protocol: "https",
				hostname: "i.scdn.co",
			},
		],
	},
	allowedDevOrigins: ["192.168.18.184"],
	agentRules: false,
	experimental: {
		agentUpgrade: false,
	},
};

export default nextConfig;
