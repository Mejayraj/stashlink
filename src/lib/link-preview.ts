import type { LinkMetadata } from "./types";

export function linkPreviewPatch(currentTitle: string, metadata: LinkMetadata) {
  return {
    title: metadata.title ?? currentTitle,
    imageUrl: metadata.image,
    metaChecked: true,
  };
}