"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isZipArchive = isZipArchive;
const LOCAL_FILE_HEADER = 0x04034b50;
const CENTRAL_DIRECTORY_HEADER = 0x02014b50;
const END_OF_CENTRAL_DIRECTORY = 0x06054b50;
const EOCD_MIN_BYTES = 22;
const MAX_COMMENT_BYTES = 65_535;
/** Validates the ZIP container structure without extracting or loading code. */
function isZipArchive(buffer) {
    if (buffer.length < EOCD_MIN_BYTES)
        return false;
    if (buffer.readUInt32LE(0) !== LOCAL_FILE_HEADER)
        return false;
    const searchStart = Math.max(0, buffer.length - EOCD_MIN_BYTES - MAX_COMMENT_BYTES);
    const eocd = buffer.lastIndexOf(Buffer.from('PK\x05\x06', 'binary'));
    if (eocd < searchStart || eocd + EOCD_MIN_BYTES > buffer.length)
        return false;
    const disk = buffer.readUInt16LE(eocd + 4);
    const centralDisk = buffer.readUInt16LE(eocd + 6);
    const entriesOnDisk = buffer.readUInt16LE(eocd + 8);
    const entriesTotal = buffer.readUInt16LE(eocd + 10);
    const centralSize = buffer.readUInt32LE(eocd + 12);
    const centralOffset = buffer.readUInt32LE(eocd + 16);
    const commentLength = buffer.readUInt16LE(eocd + 20);
    if (disk !== 0 || centralDisk !== 0 || entriesTotal === 0)
        return false;
    if (entriesOnDisk !== entriesTotal || centralSize === 0)
        return false;
    if (centralOffset + centralSize > eocd)
        return false;
    if (centralOffset + 4 > buffer.length)
        return false;
    if (buffer.readUInt32LE(centralOffset) !== CENTRAL_DIRECTORY_HEADER)
        return false;
    return eocd + EOCD_MIN_BYTES + commentLength === buffer.length;
}
