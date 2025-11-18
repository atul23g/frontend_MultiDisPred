import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { CloudUpload, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  selectedFile?: File;
}

export default function UploadZone({ onFileSelect, selectedFile }: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
  });

  return (
    <Card
      {...getRootProps()}
      className={`border-2 border-dashed cursor-pointer transition-all min-h-64 flex items-center justify-center hover-elevate ${
        isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/30"
      }`}
      data-testid="upload-zone"
    >
      <input {...getInputProps()} data-testid="input-file" />
      <div className="text-center p-8">
        {selectedFile ? (
          <>
            <FileText className="h-16 w-16 mx-auto mb-4 text-primary" />
            <h3 className="text-lg font-semibold mb-2">{selectedFile.name}</h3>
            <p className="text-sm text-muted-foreground">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
            <p className="text-xs text-muted-foreground mt-4">Click or drag to replace</p>
          </>
        ) : (
          <>
            <CloudUpload className="h-16 w-16 mx-auto mb-4 text-primary" />
            <h3 className="text-lg font-semibold mb-2">
              {isDragActive ? "Drop your file here" : "Upload Medical Report"}
            </h3>
            <p className="text-sm text-muted-foreground mb-2">
              Drag and drop your PDF file here, or click to browse
            </p>
            <p className="text-xs text-muted-foreground">Only PDF files are accepted</p>
          </>
        )}
      </div>
    </Card>
  );
}
