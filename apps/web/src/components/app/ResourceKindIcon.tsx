// @boundary: server
import {
  File,
  FilePdf,
  FileText,
  FileXls,
} from "@phosphor-icons/react/dist/ssr";
import type { ResourceKind } from "@/types/domain";

export const kindLabel: Record<ResourceKind, string> = {
  pdf: "PDF",
  xlsx: "Excel",
  bases: "Bases",
  other: "Otro",
};

export function ResourceKindIcon({
  kind,
  size = 20,
}: {
  kind: ResourceKind;
  size?: number;
}) {
  const Icon =
    kind === "pdf"
      ? FilePdf
      : kind === "xlsx"
        ? FileXls
        : kind === "bases"
          ? FileText
          : File;
  return <Icon size={size} aria-hidden />;
}
