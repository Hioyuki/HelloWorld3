import { spawn, ChildProcess } from 'child_process';

/**
 * CameraController handles Raspberry Pi camera operations.
 */
export class CameraController {
  private previewProcess: ChildProcess | null = null;

  /**
   * Start camera preview for a specific duration (milliseconds).
   */
  async startPreviewForDuration(duration: number = 5000): Promise<void> {
    if (this.previewProcess) {
      console.log('[Camera] Preview already running');
      return;
    }

    return new Promise((resolve) => {
      console.log(`[Camera] Starting 5-second preview...`);
      // -t 5000 ?5????????????????
      this.previewProcess = spawn('rpicam-still', ['-t', duration.toString()], { stdio: 'inherit' });

      this.previewProcess.on('exit', () => {
        console.log('[Camera] Preview finished');
        this.previewProcess = null;
        resolve();
      });
    });
  }

  /**
   * Take a still photo.
   */
  takePhoto(filename: string = 'photo.jpg'): Promise<void> {
    return new Promise((resolve, reject) => {
      console.log(`[Camera] Capturing photo to ${filename}...`);
      
      const capture = spawn('rpicam-still', ['-o', filename, '-n', '--immediate']);

      capture.on('error', (err) => {
        console.error(`[Camera] Failed to start process: ${err.message}`);
        reject(err); 
      });

      capture.on('exit', (code) => {
        if (code === 0) {
          console.log('[Camera] Photo captured');
          resolve();
        } else {
          reject(new Error(`Camera capture failed with code ${code}`));
        }
      });
    });
  }
}

/**
 * Sensor simulator: generates random values
 */
export class Sensor {
  async readValue(): Promise<number> {
    await new Promise((r) => setTimeout(r, 500));
    return Math.floor(Math.random() * 100);
  }
}

/**
 * Monitoring system: triggers camera when threshold exceeded
 */
export class MonitoringSystem {
  private camera: CameraController = new CameraController();
  private sensor: Sensor = new Sensor();
  private threshold: number;
  private history: number[] = [];

  constructor(threshold: number) {
    this.threshold = threshold;
  }

  /**
   * RECURSION: Calls itself until 'remaining' reaches zero.
   */
  async start(remaining: number): Promise<void> {
    if (remaining <= 0) {
      console.log('[System] Monitoring finished via recursion');
      return;
    }

    if (this.history.length === 0) {
      console.log('[System] Monitoring started');
      // ????????5??????????
      await this.camera.startPreviewForDuration(5000);
    }

    const value = await this.sensor.readValue();
    console.log(`[Sensor] Value: ${value} (Scans left: ${remaining})`);
    this.history.push(value);

    if (value >= this.threshold) {
      console.log('[System] Threshold exceeded! Activating camera...');
      try {
        await this.camera.takePhoto(`photo_rec_${remaining}.jpg`);
      } catch (err) {
        console.error('[Error] Capture failed:', err);
      }
    }

    return await this.start(remaining - 1);
  }

  printHistory(): void {
    console.log('[History] Sensor values:', this.history.join(', '));
  }
}