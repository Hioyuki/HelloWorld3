import { MonitoringSystem } from './CameraSystem';

(async () => {
  console.log('=== Raspberry Pi Camera Monitoring ===');

  const system = new MonitoringSystem(30);
  await system.start(5);

  system.printHistory();

  console.log('=== Program Finished ===');
})();
