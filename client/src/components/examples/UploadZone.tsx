import { useState } from "react";
import UploadZone from "../UploadZone";

export default function UploadZoneExample() {
  const [file, setFile] = useState<File | undefined>();

  return (
    <div className="p-8 max-w-2xl">
      <UploadZone onFileSelect={setFile} selectedFile={file} />
    </div>
  );
}
