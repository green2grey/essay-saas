export interface ExtractedStore {
  // Write normalized UTF-8 text after extraction
  writeExtracted(sourceVersionId: string, text: string): Promise<{ objectKey: string }>;

  // Read chunk text by byte range [startByte, endByte)
  readChunkText(objectKey: string, startByte: number, endByte: number): Promise<string>;
}
