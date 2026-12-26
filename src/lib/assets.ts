import fs from "fs";
import path from "path";
import type { OptionalProjectAssets } from "@/components/FeaturedProjects";

const PUBLIC_DIR = path.join(process.cwd(), "public");

function fileExists(relativePath: string): boolean {
  try {
    return fs.existsSync(path.join(PUBLIC_DIR, relativePath));
  } catch {
    return false;
  }
}

function listImages(relativeDir: string): string[] {
  try {
    const dir = path.join(PUBLIC_DIR, relativeDir);
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((name) => /\.(png|jpe?g|webp)$/i.test(name))
      .sort();
  } catch {
    return [];
  }
}

export function getOptionalAssets(): {
  hasPortrait: boolean;
  projectAssets: OptionalProjectAssets;
} {
  return {
    hasPortrait: fileExists("images/profile/satwika-portrait.jpg"),
    projectAssets: {
      quickpickCustomerAndroid: fileExists("images/projects/quickpick/customer-android.png"),
      quickpickMerchantAndroid: fileExists("images/projects/quickpick/merchant-android.png"),
      spendwiseAndroid: fileExists("images/projects/spendwise/android-app.png"),
      buybasketScreens: listImages("images/projects/buybasket"),
    },
  };
}
