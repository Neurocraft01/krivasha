import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const publicDir = path.join(process.cwd(), 'public');
    
    // Recursive function to get all files
    const getFiles = (dir: string, fileList: string[] = []) => {
      const files = fs.readdirSync(dir);
      files.forEach((file) => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
          getFiles(filePath, fileList);
        } else {
          // Filter for image extensions
          if (/\.(jpg|jpeg|png|gif|webp|svg)$/i.test(file)) {
            // Convert absolute path to relative public path
            const relativePath = filePath.replace(publicDir, '').replace(/\\/g, '/');
            fileList.push(relativePath);
          }
        }
      });
      return fileList;
    };

    const images = getFiles(publicDir);
    return NextResponse.json({ images });
  } catch (error) {
    console.error('Error reading public directory:', error);
    return NextResponse.json({ error: 'Failed to list images' }, { status: 500 });
  }
}
