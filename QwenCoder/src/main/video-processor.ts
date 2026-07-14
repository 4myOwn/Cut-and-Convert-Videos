import { spawn, ChildProcess } from 'child_process';
import path from 'path';
import fs from 'fs';

export interface EncodeConfig {
  inputPath: string;
  outputPath: string;
  codec: 'vp8' | 'vp9';
  crf: number;
  startTime: number;
  endTime: number;
}

export interface EncodeProgress {
  percent: number;
  currentFrame: number;
  totalFrames: number;
  status: string;
}

export interface VideoMetadata {
  duration: number;
  width: number;
  height: number;
  fps: number;
  codec: string;
}

export class VideoProcessor {
  private currentProcess: ChildProcess | null = null;
  private zigBinaryPath: string;

  constructor() {
    // Determine the path to the Zig binary based on environment
    if (process.env.NODE_ENV === 'development') {
      this.zigBinaryPath = path.join(__dirname, '../../src/zig/zig-out/bin/video-encoder');
    } else {
      this.zigBinaryPath = path.join(process.resourcesPath, 'video-encoder');
    }
    
    // On Windows, add .exe extension
    if (process.platform === 'win32' && !this.zigBinaryPath.endsWith('.exe')) {
      this.zigBinaryPath += '.exe';
    }
  }

  async getMetadata(filePath: string): Promise<VideoMetadata> {
    // For now, return placeholder metadata
    // In production, this would use ffprobe or parse via Zig
    return {
      duration: 10,
      width: 1920,
      height: 1080,
      fps: 30,
      codec: 'h264',
    };
  }

  async encode(config: EncodeConfig): Promise<{ outputPath: string }> {
    return new Promise((resolve, reject) => {
      // Validate CRF range
      if (config.crf < 0 || config.crf > 63) {
        reject(new Error('CRF must be between 0 and 63'));
        return;
      }

      // Validate time range
      if (config.startTime >= config.endTime) {
        reject(new Error('Start time must be less than end time'));
        return;
      }

      // Check if Zig binary exists
      if (!fs.existsSync(this.zigBinaryPath)) {
        console.warn('Zig binary not found, using fallback FFmpeg CLI');
        this.encodeWithFFmpeg(config).then(resolve).catch(reject);
        return;
      }

      const codecId = config.codec === 'vp8' ? '0' : '1';
      const args = [
        config.inputPath,
        config.outputPath,
        config.codec,
        config.crf.toString(),
        config.startTime.toString(),
        config.endTime.toString(),
      ];

      try {
        this.currentProcess = spawn(this.zigBinaryPath, args);

        this.currentProcess.stdout?.on('data', (data) => {
          console.log(`Zig Encoder: ${data}`);
        });

        this.currentProcess.stderr?.on('data', (data) => {
          console.error(`Zig Encoder Error: ${data}`);
        });

        this.currentProcess.on('close', (code) => {
          this.currentProcess = null;
          if (code === 0) {
            resolve({ outputPath: config.outputPath });
          } else {
            reject(new Error(`Encoder exited with code ${code}`));
          }
        });

        this.currentProcess.on('error', (err) => {
          this.currentProcess = null;
          reject(err);
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  private async encodeWithFFmpeg(config: EncodeConfig): Promise<{ outputPath: string }> {
    return new Promise((resolve, reject) => {
      const duration = config.endTime - config.startTime;
      
      const args = [
        '-y', // Overwrite output
        '-ss', config.startTime.toString(),
        '-t', duration.toString(),
        '-i', config.inputPath,
        '-c:v', config.codec,
        '-crf', config.crf.toString(),
        '-b:v', '0', // Variable bitrate
        config.outputPath,
      ];

      this.currentProcess = spawn('ffmpeg', args);

      this.currentProcess.stdout?.on('data', (data) => {
        console.log(`FFmpeg: ${data}`);
      });

      this.currentProcess.stderr?.on('data', (data) => {
        console.log(`FFmpeg: ${data}`);
      });

      this.currentProcess.on('close', (code) => {
        this.currentProcess = null;
        if (code === 0) {
          resolve({ outputPath: config.outputPath });
        } else {
          reject(new Error(`FFmpeg exited with code ${code}`));
        }
      });

      this.currentProcess.on('error', (err) => {
        this.currentProcess = null;
        reject(err);
      });
    });
  }

  cancel(): void {
    if (this.currentProcess) {
      this.currentProcess.kill();
      this.currentProcess = null;
    }
  }
}
