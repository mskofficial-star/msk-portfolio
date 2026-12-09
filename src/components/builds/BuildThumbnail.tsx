import type { Build } from "../../types/portfolio";
import { CampusHubPreview } from "./previews/CampusHubPreview";
import { FrameSyncPreview } from "./previews/FrameSyncPreview";
import { UtilitySuitePreview } from "./previews/UtilitySuitePreview";

export function BuildThumbnail({ preview }: { preview: Build["preview"] }) {
  if (preview === "campus") return <CampusHubPreview />;
  if (preview === "framesync") return <FrameSyncPreview />;
  return <UtilitySuitePreview />;
}
