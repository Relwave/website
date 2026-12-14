"use client";

import { useEffect, useState } from "react";

export const GITHUB_URL = "https://github.com/Relwave/relwave-app";

export function useLatestRelease() {
  const [version, setVersion] = useState("");
  const [versionNo, setVersionNo] = useState("");

  useEffect(() => {
    fetch("/api/version")
      .then((res) => res.json())
      .then((data) => {
        if (data?.version) {
          setVersion(data.version);
          setVersionNo(String(data.version).replace(/^v/, ""));
        }
      })
      .catch(() => {});
  }, []);

  const downloadUrl = version
    ? `${GITHUB_URL}/releases/download/${version}/RelWave_${versionNo}_x64-setup.exe`
    : `${GITHUB_URL}/releases/latest`;

  return { version, versionNo, downloadUrl };
}
