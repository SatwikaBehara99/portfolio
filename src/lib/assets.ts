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

/**
 * Maps real Android PNG screenshots (when provided in public/images/projects/)
 * cleanly to individual app screen tabs without requiring code edits.
 *
 * Supported drop-in folders & filenames:
 * - QuickPick Customer: public/images/projects/quickpick/customer/ (01-home.png, 02-catalog.png, 03-cart.png, 04-pickup.png) or customer-android.png
 * - QuickPick Merchant: public/images/projects/quickpick/merchant/ (01-dashboard.png, 02-orders.png, 03-products.png, 04-verify.png) or merchant-android.png
 * - SpendWise AI Android: public/images/projects/spendwise/android/ (01-dashboard.png, 02-transactions.png, 03-budgets.png, 04-insights.png) or android-app.png
 */
function resolveScreenMap(
  folder: string,
  screenIds: string[],
  singleFallbackFile?: string
): Record<string, string> {
  const result: Record<string, string> = {};
  const files = listImages(folder);

  screenIds.forEach((screenId, idx) => {
    const prefix = `${String(idx + 1).padStart(2, "0")}-`;
    const matched = files.find((f) => f.startsWith(prefix)) || files[idx];
    if (matched) {
      result[screenId] = `/${folder.replaceAll("\\", "/")}/${matched}`;
    }
  });

  if (Object.keys(result).length === 0 && singleFallbackFile && fileExists(singleFallbackFile)) {
    result[screenIds[0]] = `/${singleFallbackFile.replaceAll("\\", "/")}`;
  }

  return result;
}

export function getOptionalAssets(): {
  hasPortrait: boolean;
  projectAssets: OptionalProjectAssets;
} {
  return {
    hasPortrait: fileExists("images/profile/satwika-portrait.jpg"),
    projectAssets: {
      quickpickCustomerScreens: resolveScreenMap(
        "images/projects/quickpick/customer",
        ["qp-c-home", "qp-c-catalog", "qp-c-cart", "qp-c-orders"],
        "images/projects/quickpick/customer-android.png"
      ),
      quickpickMerchantScreens: resolveScreenMap(
        "images/projects/quickpick/merchant",
        ["qp-m-overview", "qp-m-orders", "qp-m-products", "qp-m-verify"],
        "images/projects/quickpick/merchant-android.png"
      ),
      spendwiseAndroidScreens: resolveScreenMap(
        "images/projects/spendwise/android",
        ["sw-dashboard", "sw-transactions", "sw-budgets", "sw-insights"],
        "images/projects/spendwise/android-app.png"
      ),
      buybasketScreens: listImages("images/projects/buybasket"),
    },
  };
}
