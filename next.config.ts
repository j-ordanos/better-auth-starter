import type { NextConfig } from "next";
import { withDocs } from "@farming-labs/next/config";

const nextConfig: NextConfig = {
  /* config options here */
};

export default withDocs(nextConfig as any);
